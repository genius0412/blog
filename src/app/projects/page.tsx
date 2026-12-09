// The projects page (content: src/content/handsOn.ts). Laid out like the
// project pages of portfolios that read well: an index you can skim in
// seconds, then one write-up per project where the work (screenshots, CAD,
// video) comes first and every image is captioned. One typeface, no badges,
// chips or stat cards. /portfolio is the overview of everything else.

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { contributions, handsOnIntro, handsOnSections, type HandsOnProject, type ProjectMedia } from "@/content/handsOn";
import { itemById } from "@/content/data";
import { getDsimStats } from "@/lib/dsimStats";
import Footer from "@/components/Footer";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
	title: handsOnIntro.title,
	description:
		"Robots, a driving simulator used by thousands of FTC students, and accessibility tools that Dohun Kim designed, built and programmed, with screenshots, CAD, video, and what he did on each.",
	path: "/projects",
});

const fmt = (n: number) => n.toLocaleString("en-US");

const sentenceCase = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

type IndexRow = { year: string; name: string; summary: string; role: string; href: string; link?: { label: string; href: string } };

/** "Play it: playdsim.com" → "playdsim.com"; "Robot code (GitHub)" → "GitHub". */
function shortLabel(label: string): string {
	const afterColon = label.split(": ").pop() ?? label;
	return afterColon.match(/\(([^)]+)\)$/)?.[1] ?? afterColon;
}

function startYear(dates: string): string {
	return dates.match(/\d{4}/)?.[0] ?? dates;
}

export default async function ProjectsPage() {
	const stats = await getDsimStats();
	const projects = handsOnSections.flatMap((s) => s.projects);

	// The index: every project write-up below, then smaller work that has no
	// write-up of its own. Newest first.
	const extra: IndexRow[] = [
		...contributions
			.filter((c) => c.title !== "Weston Robotics")
			.map((c) => ({
				year: "Ongoing",
				name: c.title,
				summary: c.description.replace(/^I write and maintain the docs for /, "Docs for ").replace(/\.$/, ""),
				role: c.role,
				href: c.link?.href ?? "",
				link: c.link,
			})),
		...(["empower", "voya"] as const).flatMap((id) => {
			const it = itemById(id);
			if (!it) return [];
			const link = it.links?.[0];
			return [
				{
					year: it.start ?? "",
					name: it.title,
					summary:
						id === "empower"
							? "Website for a student-run tutoring nonprofit"
							: "Choose-your-own-adventure study game, for AP Physics C",
					role: id === "empower" ? "Website coordinator" : "Developer",
					href: link?.href ?? "",
					link,
				},
			];
		}),
	];
	const rows: IndexRow[] = [
		...projects.map((p) => ({
			year: startYear(p.dates),
			name: p.name,
			summary: p.summary,
			role: p.role,
			href: `#${p.id}`,
			link: p.links.find((l) => l.href.startsWith("http")),
		})),
		...extra,
	].sort((a, b) => {
		// Dated work first, newest on top; ongoing contributions, then undated, last.
		const y = (r: IndexRow) => (/\d{4}/.test(r.year) ? parseInt(r.year, 10) : r.year ? 0 : -1);
		return y(b) - y(a);
	});

	return (
		<>
		<main id="main-content" tabIndex={-1} className="mx-auto max-w-[920px] px-5 pb-24 pt-16 font-sans text-ink sm:px-8 sm:pt-24">
			<h1 className="font-sans text-[34px] font-semibold tracking-[-0.02em] sm:text-[40px]">{handsOnIntro.title}</h1>
			<p className="mt-4 max-w-[62ch] text-[17px] leading-[1.6] text-muted">{handsOnIntro.lead}</p>

			{/* ── Index ────────────────────────────────────────── */}
			<table className="mt-14 w-full border-collapse text-left text-[15px]">
				<caption className="sr-only">All projects, newest first</caption>
				<thead>
					<tr className="border-b border-ink/80 text-[13px] text-muted">
						<th scope="col" className="w-[76px] py-2 pr-4 font-normal">
							Year
						</th>
						<th scope="col" className="py-2 pr-4 font-normal">
							Project
						</th>
						<th scope="col" className="hidden py-2 pr-4 font-normal md:table-cell">
							My role
						</th>
						<th scope="col" className="hidden py-2 font-normal sm:table-cell">
							Link
						</th>
					</tr>
				</thead>
				<tbody>
					{rows.map((r) => {
						const internal = r.href.startsWith("#");
						return (
							<tr key={r.name} className="group border-b border-border align-top">
								<td className="py-3 pr-4 tabular-nums text-muted">{r.year}</td>
								<td className="py-3 pr-4">
									{internal ? (
										<a href={r.href} className="font-medium text-ink underline-offset-4 hover:underline">
											{r.name}
										</a>
									) : (
										<span className="font-medium">{r.name}</span>
									)}
									<span className="block text-muted">{r.summary}</span>
								</td>
								<td className="hidden py-3 pr-4 text-muted md:table-cell">{sentenceCase(r.role)}</td>
								<td className="hidden py-3 sm:table-cell">
									{r.link && (
										<a href={r.link.href} target="_blank" rel="noreferrer" className="whitespace-nowrap text-muted hover:text-ink">
											{shortLabel(r.link.label)} ↗
										</a>
									)}
								</td>
							</tr>
						);
					})}
				</tbody>
			</table>

			{/* ── Write-ups ────────────────────────────────────── */}
			{handsOnSections.map((section) => (
				<section key={section.id} aria-labelledby={`h-${section.id}`} className="mt-28">
					<h2 id={`h-${section.id}`} className="font-sans text-[13px] font-normal text-muted">
						{section.label}
					</h2>
					{section.projects.map((p) => (
						<WriteUp key={p.id} p={p} live={p.liveStats === "dsim" && stats ? `${fmt(stats.users)} players and ${fmt(stats.games)} matches so far` : null} />
					))}
				</section>
			))}

			<p className="mt-24 border-t border-border pt-8 text-[15px] text-muted">
				Research, competitions, music and everything else are on the{" "}
				<Link href="/portfolio" className="text-ink underline underline-offset-4">
					full portfolio
				</Link>
				.
			</p>
		</main>
		<Footer />
		</>
	);
}

function WriteUp({ p, live }: { p: HandsOnProject; live: string | null }) {
	const media = [p.cover, ...(p.media ?? [])].filter(Boolean) as ProjectMedia[];
	return (
		<article id={p.id} className="scroll-mt-24 border-t border-border pt-10 [&:not(:first-of-type)]:mt-20">
			<h3 className="font-sans text-[26px] font-semibold leading-tight tracking-[-0.015em]">{p.title}</h3>
			<p className="mt-2 text-[15px] text-muted">
				{p.dates} · {sentenceCase(p.role)} · {p.context}
			</p>
			<p className="mt-5 max-w-[62ch] text-[18px] leading-[1.55]">{p.tagline}</p>
			{live && <p className="mt-2 text-[15px] text-muted">{sentenceCase(live)}.</p>}

			<div className="mt-8 grid gap-8">
				{media.map((m, i) => (
					<Media key={i} m={m} />
				))}
			</div>

			<div className="mt-10 grid max-w-[62ch] gap-7 text-[16px] leading-[1.65]">
				{p.why && (
					<div>
						<h4 className="font-sans text-[15px] font-semibold">Why</h4>
						<p className="mt-1.5">{p.why}</p>
					</div>
				)}
				<div>
					<h4 className="font-sans text-[15px] font-semibold">What I did</h4>
					<ul className="mt-1.5 list-disc space-y-1.5 pl-5 marker:text-muted">
						{p.did.map((d) => (
							<li key={d}>{d}</li>
						))}
					</ul>
				</div>
				{p.results && p.results.length > 0 && (
					<div>
						<h4 className="font-sans text-[15px] font-semibold">What came of it</h4>
						<ul className="mt-1.5 list-disc space-y-1.5 pl-5 marker:text-muted">
							{p.results.map((d) => (
								<li key={d}>{d}</li>
							))}
						</ul>
					</div>
				)}
				{(p.howItWorks || p.howItWorksNote) && (
					<details className="group border-t border-border pt-4">
						<summary className="cursor-pointer list-none font-semibold text-ink [&::-webkit-details-marker]:hidden">
							<span className="inline-block w-4 text-muted transition-transform group-open:rotate-90">›</span>
							How it works
						</summary>
						{p.howItWorks ? (
							<ul className="mt-3 list-disc space-y-2 pl-5 text-[15px] marker:text-muted">
								{p.howItWorks.map((h) => (
									<li key={h}>{h}</li>
								))}
							</ul>
						) : (
							<p className="mt-3 text-[15px] text-muted">{p.howItWorksNote}</p>
						)}
					</details>
				)}
				{p.thread && (
					<p className="text-[15px] text-muted">
						{p.thread.text}{" "}
						<a href={p.thread.href} className="text-ink underline underline-offset-4">
							{p.thread.label}
						</a>
					</p>
				)}
				<p className="text-[15px] text-muted">Built with {p.tools.join(", ")}.</p>
				<p className="flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
					{[...p.links, ...(p.detailHref ? [{ label: "Full write-up", href: p.detailHref }] : [])].map((l) => {
						const ext = l.href.startsWith("http");
						return (
							<a
								key={l.href}
								href={l.href}
								{...(ext ? { target: "_blank", rel: "noreferrer" } : {})}
								className="text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink"
							>
								{l.label}
								{ext ? " ↗" : " →"}
							</a>
						);
					})}
				</p>
			</div>
		</article>
	);
}

const frame = "overflow-hidden rounded-[6px] border border-ink/10 bg-white";

function Media({ m }: { m: ProjectMedia }) {
	if (m.kind === "image") {
		return (
			<figure>
				<div className={frame}>
					<Image src={m.src} alt={m.alt} width={m.width} height={m.height} className="h-auto w-full" sizes="(min-width: 920px) 860px, 100vw" />
				</div>
				<figcaption className="mt-2.5 text-[14px] leading-snug text-muted">{m.caption}</figcaption>
			</figure>
		);
	}
	if (m.kind === "youtube") {
		return (
			<figure>
				<div className={`${frame} relative aspect-video`}>
					<iframe
						src={`https://www.youtube-nocookie.com/embed/${m.id}`}
						title={m.title}
						loading="lazy"
						allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
						allowFullScreen
						className="absolute inset-0 h-full w-full"
					/>
				</div>
				<figcaption className="mt-2.5 text-[14px] leading-snug text-muted">{m.caption}</figcaption>
			</figure>
		);
	}
	if (m.kind === "gallery") {
		const n = m.items.length;
		return (
			<figure>
				<div className={`grid gap-4 ${n >= 4 ? "grid-cols-2 md:grid-cols-4" : "sm:grid-cols-2"}`}>
					{m.items.map((it) => (
						<div key={it.src}>
							<div className={frame}>
								<Image
									src={it.src}
									alt={it.alt}
									width={it.width}
									height={it.height}
									className="h-auto w-full"
									sizes={n >= 4 ? "(min-width: 768px) 210px, 50vw" : "(min-width: 640px) 430px, 100vw"}
								/>
							</div>
							<p className="mt-2.5 text-[14px] leading-snug">
								<span className="font-medium text-ink">{it.label}.</span> <span className="text-muted">{it.note}</span>
							</p>
						</div>
					))}
				</div>
				{m.caption && <figcaption className="mt-3 text-[14px] text-muted">{m.caption}</figcaption>}
			</figure>
		);
	}
	// A pipeline a photo can't show: plain numbered steps.
	return (
		<figure className="rounded-[6px] border border-ink/10 bg-white p-5 sm:p-6">
			<p className="text-[15px] font-semibold">{m.title}</p>
			<ol className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
				{m.steps.map((s, i) => (
					<li key={s.label} className="text-[14.5px] leading-snug">
						<span className="text-muted tabular-nums">{i + 1}.</span> <span className="font-medium">{s.label}</span>
						<p className="mt-1 text-muted">{s.detail}</p>
					</li>
				))}
			</ol>
			{m.caption && <figcaption className="mt-5 border-t border-border pt-3 text-[14px] text-muted">{m.caption}</figcaption>}
		</figure>
	);
}
