// Prints what public sources say about the facts on this site and the résumé,
// for comparing by hand (or by Claude: see docs/keeping-current.md). Read-only.
//
//   yarn check-facts

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const HORIZON = 36596;
const HORIZON_CHANNEL = "UCyy-ofWsAIaTaQwDK9i7P_w";
const ARXIV = ["2508.18277", "2501.06675"];
// FTC seasons are named by the year they start in, and kick off in September.
const now = new Date();
const SEASON = now.getMonth() >= 8 ? now.getFullYear() : now.getFullYear() - 1;

const get = (url, init) => fetch(url, { signal: AbortSignal.timeout(20000), ...init });
const json = async (url, init) => {
	const res = await get(url, init);
	if (!res.ok) throw new Error(`HTTP ${res.status}`);
	return res.json();
};
const tag = (xml, name) => xml.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`))?.[1].replace(/\s+/g, " ").trim();

// Sections run at the same time, each collecting its own lines, and print in order.
const sections = [];
function section(title, fn) {
	const lines = [];
	const print = (s) => lines.push(s);
	const done = fn(print).catch((e) => print(`UNAVAILABLE: ${e.message}`));
	sections.push(done.then(() => `\n## ${title}\n${lines.join("\n")}`));
}

section(`FTC world record, ${SEASON} season (FTCScout, highest non-penalty score)`, async (print) => {
	const query = `{ r: tradWorldRecord(season: ${SEASON}) { id eventCode actualStartTime event { name }
		teams { teamNumber alliance team { name } }
		scores { ... on MatchScores${SEASON} { red { totalPointsNp } blue { totalPointsNp } } } } }`;
	const { data, errors } = await json("https://api.ftcscout.org/graphql", {
		method: "POST",
		headers: { "content-type": "application/json" },
		body: JSON.stringify({ query }),
	});
	if (!data?.r) throw new Error(errors?.[0]?.message ?? "no record");
	const { r } = data;
	const red = r.scores.red.totalPointsNp;
	const blue = r.scores.blue.totalPointsNp;
	const winners = r.teams.filter((t) => t.alliance === (red >= blue ? "Red" : "Blue"));
	print(`${Math.max(red, blue)} points, ${r.event.name}, ${r.actualStartTime?.slice(0, 10)}, match ${r.id}`);
	print(`Alliance: ${winners.map((t) => `${t.teamNumber} ${t.team.name}`).join(" + ")}`);
	print(`Horizon holds it: ${winners.some((t) => t.teamNumber === HORIZON) ? "YES" : "NO"}`);
});

section(`Horizon (${HORIZON}), ${SEASON} season (FTCScout)`, async (print) => {
	const base = `https://api.ftcscout.org/rest/v1/teams/${HORIZON}`;
	const quick = await json(`${base}/quick-stats?season=${SEASON}`);
	print(`Best non-penalty OPR ${quick.tot.value.toFixed(1)}, currently #${quick.tot.rank} in the world`);
	for (const e of await json(`${base}/events/${SEASON}`)) {
		const s = e.stats;
		print(s ? `${e.eventCode}: rank ${s.rank}, ${s.wins}-${s.losses}-${s.ties}, npOPR ${s.opr?.totalPointsNp?.toFixed(1)}` : `${e.eventCode}: not played yet`);
	}
	const awards = await json(`${base}/awards?season=${SEASON}`);
	print(awards.length ? awards.map((a) => `Award: ${a.type} #${a.placement} at ${a.eventCode}`).join("\n") : "No awards yet");
});

section("Horizon's latest videos (YouTube)", async (print) => {
	const res = await get(`https://www.youtube.com/feeds/videos.xml?channel_id=${HORIZON_CHANNEL}`);
	if (!res.ok) throw new Error(`HTTP ${res.status}`);
	for (const e of (await res.text()).split("<entry>").slice(1, 7))
		print(`${tag(e, "published").slice(0, 10)}  ${tag(e, "title")}  https://www.youtube.com/watch?v=${tag(e, "yt:videoId")}`);
});

section("DSIM (the site reads this live; the résumé via `yarn resume`)", async (print) => {
	const s = await json("https://dohun-sim-decode.fly.dev/api/stats");
	print(`${s.users} players, ${s.games} matches`);
	print(`Résumé: ${fs.readFileSync(path.join(root, "resume", "dsim-stats.tex"), "utf8").match(/\}\{[\d,]+/g).map((m) => m.slice(2) + "+").join(" players, ")} matches`);
});

section("Codeforces", async (print) => {
	const { result } = await json("https://codeforces.com/api/user.info?handles=genius0412");
	print(`max rating ${result[0].maxRating} (${result[0].maxRank}), now ${result[0].rating}`);
});

section("Papers (arXiv)", async (print) => {
	const res = await get(`https://export.arxiv.org/api/query?id_list=${ARXIV.join(",")}`);
	if (!res.ok) throw new Error(`HTTP ${res.status}`);
	for (const e of (await res.text()).split("<entry>").slice(1))
		print(`${tag(e, "title")}: updated ${tag(e, "updated").slice(0, 10)}, journal: ${tag(e, "arxiv:journal_ref") ?? "none listed"}`);
});

section("Public GitHub repositories, recently pushed", async (print) => {
	const repos = await json("https://api.github.com/users/genius0412/repos?sort=pushed&per_page=8");
	for (const r of repos) print(`${r.pushed_at.slice(0, 10)}  ${r.name}  ${r.stargazers_count}★  ${r.description ?? ""}`);
});

section("Links on the site and résumé", async (print) => {
	const files = ["src/content/data.ts", "src/content/handsOn.ts", "resume/resume.tex"];
	const text = files.map((f) => fs.readFileSync(path.join(root, f), "utf8")).join("\n");
	// Skip URLs built from a template (`https://…/${id}`): they aren't links by themselves.
	const urls = [...new Set(text.match(/https?:\/\/[^\s"'}`<>)]+/g))].filter((u) => !u.includes("${"));
	const bad = [];
	await Promise.all(
		urls.map(async (u) => {
			try {
				const res = await get(u);
				if (!res.ok) bad.push(`HTTP ${res.status}  ${u}`);
			} catch (e) {
				bad.push(`${e.cause?.code ?? e.message}  ${u}`);
			}
		}),
	);
	print(`${urls.length} checked, ${bad.length} to look at (403, 429 and 999 usually mean the site blocks scripts; in the cloud, github.com is limited to this repository)`);
	bad.forEach((b) => print(b));
});

for (const s of sections) console.log(await s);
