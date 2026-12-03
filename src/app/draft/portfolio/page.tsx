// DRAFT: a redesigned portfolio for admissions readers and employers.
// Deliberately outside the site's warm design system (own fonts, palette and
// layout). Not linked from anywhere and marked noindex until it's approved.
// Content lives in src/content/portfolioDraft.ts.

import type { Metadata } from "next";
import Image from "next/image";
import { Archivo, JetBrains_Mono, Newsreader } from "next/font/google";
import { getDsimStats } from "@/lib/dsimStats";
import {
	caseStudies,
	claw,
	intro,
	matrixColumns,
	offKeyboard,
	people,
	proof,
	record,
	school,
	skills,
	threads,
	toolbox,
	type CaseStudy,
} from "@/content/portfolioDraft";
import { LensDoor, LensProvider, LensTabs, LensToggle } from "@/components/portfolioDraft/Lens";
import "./draft.css";

const display = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--pd-display", display: "swap" });
const serif = Newsreader({
	subsets: ["latin"],
	style: ["normal", "italic"],
	axes: ["opsz"],
	variable: "--pd-serif",
	display: "swap",
});
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--pd-mono", display: "swap" });

export const metadata: Metadata = {
	title: "Portfolio (draft)",
	robots: { index: false, follow: false },
};

const fmt = (n: number) => n.toLocaleString("en-US");

const nav = [
	{ href: "#threads", label: "Threads" },
	{ href: "#work", label: "Work" },
	{ href: "#skills", label: "Skills" },
	{ href: "#record", label: "Record" },
	{ href: "#people", label: "People" },
	{ href: "#contact", label: "Contact" },
];

export default async function DraftPortfolio() {
	const stats = await getDsimStats();
	const cells = proof.flatMap((p) => {
		if ("value" in p) return [{ value: p.value, label: p.label, href: p.href, live: false }];
		if (!stats) return [];
		const n = p.live === "users" ? stats.users : stats.games;
		return [{ value: fmt(n), label: p.label, href: p.href, live: true }];
	});

	return (
		<LensProvider className={`pd ${display.variable} ${serif.variable} ${mono.variable}`}>
			{/* ── Top bar ─────────────────────────────────────────── */}
			<div className="pd-bar">
				<div className="pd-wrap flex h-14 items-center justify-between gap-4">
					<a href="#top" className="pd-mono flex items-center gap-2 text-[13px] font-semibold tracking-tight">
						<span className="pd-monogram" aria-hidden>
							DK
						</span>
						<span className="hidden sm:inline">Dohun Kim</span>
						<span className="pd-draft-chip">Draft</span>
					</a>
					<nav aria-label="Sections" className="hidden items-center gap-6 lg:flex">
						{nav.map((n) => (
							<a key={n.href} href={n.href} className="pd-mono pd-navlink">
								{n.label}
							</a>
						))}
					</nav>
					<div className="flex items-center gap-2">
						<span className="pd-mono hidden text-[11px] uppercase tracking-[0.14em] text-[color:var(--mute)] md:inline">
							Read as
						</span>
						<LensToggle />
					</div>
				</div>
			</div>

			<main id="main-content">
				{/* ── Hero ───────────────────────────────────────────── */}
				<header id="top" className="pd-hero">
					<div className="pd-wrap grid gap-10 pb-14 pt-12 lg:grid-cols-12 lg:gap-8 lg:pb-20 lg:pt-20">
						<div className="lg:col-span-8">
							<p className="pd-mono pd-eyebrow">
								{intro.place} · {intro.school}
							</p>
							<h1 className="pd-name mt-5">
								Dohun
								<br />
								Kim<span className="pd-dot">.</span>
							</h1>
							<p className="pd-serif pd-statement mt-8 max-w-[34ch]">{intro.statement}</p>
							<p className="mt-5 max-w-[60ch] text-[17px] leading-relaxed text-[color:var(--ink-2)]">{intro.sub}</p>
							<div className="mt-8 flex flex-wrap gap-3">
								<a href={`mailto:${intro.email}`} className="pd-btn pd-btn-solid">
									Email me
								</a>
								<a href={intro.resume} className="pd-btn">
									Résumé (PDF)
								</a>
								<a href={intro.github} className="pd-btn" target="_blank" rel="noreferrer">
									GitHub
								</a>
							</div>
						</div>
						<figure className="lg:col-span-4 lg:pt-10">
							<div className="pd-portrait">
								<Image
									src="/images/profile.jpg"
									alt="Portrait of Dohun Kim"
									width={720}
									height={720}
									priority
									className="h-full w-full object-cover"
									sizes="(min-width: 1024px) 360px, 80vw"
								/>
							</div>
							<figcaption className="pd-mono mt-3 flex justify-between text-[11px] uppercase tracking-[0.12em] text-[color:var(--mute)]">
								<span>Fig. 0</span>
								<span>Class of 2028</span>
							</figcaption>
						</figure>
					</div>

					{/* Doors: each reader starts in a different place */}
					<div className="pd-wrap grid gap-4 pb-14 md:grid-cols-2">
						<LensDoor
							lens="admissions"
							target="#threads"
							eyebrow="Reading for admissions"
							title="Start with the threads"
							text="Three things I've kept coming back to for years, how each grew, and what I did myself. Plain language throughout."
						/>
						<LensDoor
							lens="engineering"
							target="#work"
							eyebrow="Engineer or employer"
							title="Start with the work"
							text="Five case studies with architecture notes switched on, a skills matrix with evidence, and links to code, CAD and live products."
						/>
					</div>
				</header>

				{/* ── Proof band ─────────────────────────────────────── */}
				<section aria-label="At a glance" className="pd-night">
					<div className="pd-wrap">
						<ul className="pd-proof">
							{cells.map((c) => (
								<li key={c.label}>
									<a href={c.href} className="pd-proof-cell">
										<span className={c.value.length > 6 ? "pd-proof-value pd-proof-value-long" : "pd-proof-value"}>{c.value}</span>
										<span className="pd-mono pd-proof-label">
											{c.live && (
												<span className="pd-live" title="Live from DSIM's server">
													<span className="pd-live-dot" aria-hidden />
													Live
												</span>
											)}
											{c.label}
										</span>
									</a>
								</li>
							))}
						</ul>
					</div>
				</section>

				{/* ── Threads ────────────────────────────────────────── */}
				<section id="threads" className="pd-section">
					<div className="pd-wrap">
						<SectionHead index="01" title="Threads" kicker="What I keep coming back to" />
						<div className="mt-12 grid gap-16">
							{threads.map((t, i) => (
								<article key={t.id} className="pd-reveal grid gap-6 lg:grid-cols-12 lg:gap-8">
									<div className="lg:col-span-4">
										<p className="pd-mono pd-eyebrow">Thread {String.fromCharCode(65 + i)}</p>
										<h3 className="pd-h3 mt-3">{t.title}</h3>
										<p className="pd-serif mt-4 text-[19px] leading-[1.55] text-[color:var(--ink-2)]">{t.summary}</p>
									</div>
									<ol className="pd-track lg:col-span-8">
										{t.steps.map((s, j) => (
											<li key={j} className={s.strong ? "pd-step pd-step-strong" : "pd-step"}>
												<span className="pd-mono pd-step-year">{s.year}</span>
												<span className="pd-step-node" aria-hidden />
												{s.href ? (
													<a href={s.href} className="pd-step-text pd-link">
														{s.text}
													</a>
												) : (
													<span className="pd-step-text">{s.text}</span>
												)}
											</li>
										))}
									</ol>
								</article>
							))}
						</div>
					</div>
				</section>

				{/* ── Work ───────────────────────────────────────────── */}
				<section id="work" className="pd-section pd-section-alt">
					<div className="pd-wrap">
						<SectionHead index="02" title="Selected work" kicker="Five case studies" />
						<p className="mt-6 max-w-[62ch] text-[17px] leading-relaxed text-[color:var(--ink-2)]">
							Each one says what the problem was, what I did myself, and what came of it. Below that, switch between{" "}
							<strong className="font-semibold text-[color:var(--ink)]">why it matters</strong> and{" "}
							<strong className="font-semibold text-[color:var(--ink)]">how it&apos;s built</strong>; the switch applies to all five.
						</p>
						<div className="mt-14 grid gap-24">
							{caseStudies.map((c, i) => (
								<Case key={c.id} c={c} flip={i % 2 === 1} stats={stats} />
							))}
						</div>

						{/* Claw: the design process, shown as iteration */}
						<article id="claw" className="pd-reveal mt-24 border-t border-[color:var(--line)] pt-14">
							<div className="grid gap-6 lg:grid-cols-12">
								<div className="lg:col-span-4">
									<p className="pd-mono pd-eyebrow">Design process · CAD</p>
									<h3 className="pd-h3 mt-3">{claw.title}</h3>
									<p className="mt-4 text-[16px] leading-relaxed text-[color:var(--ink-2)]">{claw.sub}</p>
									<a href={claw.link.href} target="_blank" rel="noreferrer" className="pd-link pd-mono mt-5 inline-block text-[13px]">
										{claw.link.label} ↗
									</a>
								</div>
								<ol className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-8 lg:grid-cols-4">
									{claw.versions.map((v, i) => (
										<li key={v.v} className={i === 3 ? "pd-claw pd-claw-final" : "pd-claw"}>
											<div className="relative aspect-square overflow-hidden bg-white">
												<Image
													src={`/images/projects/claw-v${i + 1}.jpg`}
													alt={`Claw version ${i + 1} in Onshape`}
													width={600}
													height={600}
													className="h-full w-full object-cover"
													sizes="(min-width: 1024px) 200px, 45vw"
												/>
												<span className="pd-mono pd-claw-v">{v.v}</span>
											</div>
											<p className="pd-mono pd-claw-verdict">{v.verdict}</p>
											<p className="px-3 pb-3 text-[13.5px] leading-snug text-[color:var(--ink-2)]">{v.note}</p>
										</li>
									))}
								</ol>
							</div>
						</article>
					</div>
				</section>

				{/* ── Skills ─────────────────────────────────────────── */}
				<section id="skills" className="pd-section">
					<div className="pd-wrap">
						<SectionHead index="03" title="Skills, with evidence" kicker="Where each one was used" />
						<p className="mt-6 max-w-[62ch] text-[17px] leading-relaxed text-[color:var(--ink-2)]">
							A skill list means little on its own. This one shows where each skill was put to work. Every column links to the
							project, and every project links to something you can check.
						</p>
						<div className="pd-reveal pd-matrix-wrap mt-10">
							<table className="pd-matrix">
								<caption className="sr-only">Skills by project: a filled square means the project used that skill.</caption>
								<thead>
									<tr>
										<th scope="col" className="pd-mono">
											Skill
										</th>
										{matrixColumns.map((col) => (
											<th key={col.id} scope="col">
												<a href={col.href} className="pd-mono pd-matrix-col">
													{col.label}
												</a>
											</th>
										))}
										<th scope="col" className="pd-mono">
											#
										</th>
									</tr>
								</thead>
								<tbody>
									{skills.map((s, i) => {
										const n = matrixColumns.filter((c) => c.skills.includes(s.id)).length;
										const groupStart = i === 0 || skills[i - 1].group !== s.group;
										return (
											<tr key={s.id} className={groupStart ? "pd-group-start" : undefined}>
												<th scope="row">
													{groupStart && <span className="pd-mono pd-group">{s.group}</span>}
													{s.label}
												</th>
												{matrixColumns.map((col) => {
													const on = col.skills.includes(s.id);
													return (
														<td key={col.id}>
															<span className={on ? "pd-cell pd-cell-on" : "pd-cell"}>
																<span className="sr-only">{on ? "Yes" : "No"}</span>
															</span>
														</td>
													);
												})}
												<td className="pd-mono pd-count">{n}</td>
											</tr>
										);
									})}
								</tbody>
							</table>
						</div>
						<div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
							{toolbox.map((g) => (
								<div key={g.group} className="pd-reveal">
									<p className="pd-mono pd-eyebrow">{g.group}</p>
									<ul className="mt-3 flex flex-wrap gap-1.5">
										{g.items.map((it) => (
											<li key={it} className="pd-chip">
												{it}
											</li>
										))}
									</ul>
								</div>
							))}
						</div>
					</div>
				</section>

				{/* ── Record ─────────────────────────────────────────── */}
				<section id="record" className="pd-section pd-night">
					<div className="pd-wrap">
						<SectionHead index="04" title="Record" kicker="Competitions & awards" dark />
						<div className="mt-12 grid gap-10 lg:grid-cols-3">
							{record.map((g) => (
								<div key={g.group} className="pd-reveal">
									<h3 className="pd-mono pd-record-head">{g.group}</h3>
									<ul>
										{g.rows.map((r) => (
											<li key={r.title + r.year} className="pd-record-row">
												<span className="pd-mono pd-record-year">{r.year}</span>
												<span>
													<span className="block text-[15px] text-[color:var(--on-night-dim)]">{r.title}</span>
													<span className="pd-record-result">{r.result}</span>
												</span>
											</li>
										))}
									</ul>
								</div>
							))}
						</div>
					</div>
				</section>

				{/* ── People ─────────────────────────────────────────── */}
				<section id="people" className="pd-section">
					<div className="pd-wrap">
						<SectionHead index="05" title="Leading & teaching" kicker="Work done for other people" />
						<ul className="mt-12 grid gap-px overflow-hidden border border-[color:var(--line)] bg-[color:var(--line)] sm:grid-cols-2 lg:grid-cols-3">
							{people.map((p) => (
								<li key={p.title} className="pd-reveal flex flex-col bg-[color:var(--paper)] p-6">
									<p className="pd-mono pd-eyebrow">{p.dates}</p>
									<h3 className="pd-h4 mt-3">{p.title}</h3>
									<p className="pd-mono mt-1 text-[12.5px] text-[color:var(--cobalt)]">{p.role}</p>
									<p className="mt-3 text-[15px] leading-relaxed text-[color:var(--ink-2)]">{p.text}</p>
									{p.metric && <p className="pd-metric mt-4">{p.metric}</p>}
									{p.link && (
										<a href={p.link.href} target="_blank" rel="noreferrer" className="pd-link pd-mono mt-auto pt-4 text-[12.5px]">
											{p.link.label} ↗
										</a>
									)}
								</li>
							))}
						</ul>
					</div>
				</section>

				{/* ── Life + School ──────────────────────────────────── */}
				<section id="school" className="pd-section pd-section-alt">
					<div className="pd-wrap grid gap-16 lg:grid-cols-12 lg:gap-10">
						<div className="lg:col-span-5">
							<SectionHead index="06" title="Off the keyboard" />
							<dl className="mt-10 grid gap-8">
								{offKeyboard.map((o) => (
									<div key={o.title} className="pd-reveal">
										<dt className="pd-mono pd-eyebrow">{o.title}</dt>
										<dd className="pd-serif mt-2 text-[19px] leading-[1.5]">{o.text}</dd>
									</div>
								))}
							</dl>
						</div>
						<div className="lg:col-span-7">
							<SectionHead index="07" title="School" />
							<div className="pd-reveal pd-card mt-10">
								<div className="flex flex-wrap items-baseline justify-between gap-2">
									<h3 className="pd-h4">{school.main.name}</h3>
									<p className="pd-mono text-[12.5px] text-[color:var(--mute)]">{school.main.detail}</p>
								</div>
								<ul className="mt-5 divide-y divide-[color:var(--line)] border-y border-[color:var(--line)]">
									{school.main.courses.map((c) => (
										<li key={c.name} className="flex items-center justify-between gap-4 py-2.5 text-[15px]">
											<span>{c.name}</span>
											<span className="pd-mono pd-score" aria-label={`AP exam score ${c.score}`}>
												{c.score}
											</span>
										</li>
									))}
								</ul>
							</div>
							<ul className="mt-6 grid gap-4">
								{school.other.map((o) => (
									<li key={o.name} className="pd-reveal border-l-2 border-[color:var(--cobalt)] pl-4">
										<p className="font-semibold">{o.name}</p>
										<p className="mt-1 text-[15px] text-[color:var(--ink-2)]">{o.detail}</p>
									</li>
								))}
							</ul>
						</div>
					</div>
				</section>

				{/* ── Contact ────────────────────────────────────────── */}
				<section id="contact" className="pd-night pd-contact">
					<div className="pd-wrap py-20 lg:py-28">
						<p className="pd-mono pd-eyebrow pd-eyebrow-dark">08 · Contact</p>
						<p className="pd-serif mt-6 max-w-[26ch] text-[clamp(28px,4.2vw,52px)] leading-[1.1]">
							Happy to talk about any of this, or to show the code.
						</p>
						<a href={`mailto:${intro.email}`} className="pd-email mt-10 block">
							{intro.email}
						</a>
						<div className="pd-mono mt-12 flex flex-wrap gap-x-8 gap-y-3 text-[13px]">
							<a href={intro.github} target="_blank" rel="noreferrer" className="pd-link-dark">
								GitHub ↗
							</a>
							<a href={intro.resume} className="pd-link-dark">
								Résumé PDF ↗
							</a>
							<a href="https://www.playdsim.com" target="_blank" rel="noreferrer" className="pd-link-dark">
								playdsim.com ↗
							</a>
							<a href="https://tia.dohunkim.xyz" target="_blank" rel="noreferrer" className="pd-link-dark">
								tia.dohunkim.xyz ↗
							</a>
						</div>
					</div>
				</section>
			</main>
		</LensProvider>
	);
}

function SectionHead({ index, title, kicker, dark }: { index: string; title: string; kicker?: string; dark?: boolean }) {
	return (
		<div className={dark ? "pd-head pd-head-dark" : "pd-head"}>
			<span className="pd-mono pd-head-index">{index}</span>
			<h2 className="pd-h2">{title}</h2>
			{kicker && <span className="pd-mono pd-head-kicker">{kicker}</span>}
		</div>
	);
}

function Case({ c, flip, stats }: { c: CaseStudy; flip: boolean; stats: Awaited<ReturnType<typeof getDsimStats>> }) {
	return (
		<article id={c.id} className="pd-case pd-reveal scroll-mt-20">
			<div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
				<div className={`lg:col-span-5 ${flip ? "lg:order-2" : ""}`}>
					<div className="flex items-start gap-4">
						<span className="pd-case-index" aria-hidden>
							{c.index}
						</span>
						<div className="pt-2">
							<p className="pd-mono pd-eyebrow">{c.kicker}</p>
							<h3 className="pd-h3 mt-2">{c.title}</h3>
						</div>
					</div>
					<p className="pd-serif mt-5 text-[22px] leading-[1.35]">{c.headline}</p>
					{c.live && stats && (
						<p className="pd-mono pd-livecount mt-5">
							<span className="pd-live-dot" aria-hidden /> {fmt(stats.users)} players · {fmt(stats.games)} matches
						</p>
					)}
					<dl className="pd-meta mt-6">
						<div>
							<dt>Role</dt>
							<dd>{c.role}</dd>
						</div>
						<div>
							<dt>When</dt>
							<dd>{c.dates}</dd>
						</div>
						<div>
							<dt>Where</dt>
							<dd>{c.context}</dd>
						</div>
					</dl>
					<ul className="mt-5 flex flex-wrap gap-1.5">
						{c.tools.map((t) => (
							<li key={t} className="pd-chip">
								{t}
							</li>
						))}
					</ul>
					<ul className="pd-mono mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[13px]">
						{c.links.map((l) => {
							const ext = l.href.startsWith("http");
							return (
								<li key={l.href}>
									<a href={l.href} className="pd-link" {...(ext ? { target: "_blank", rel: "noreferrer" } : {})}>
										{l.label} {ext ? "↗" : "→"}
									</a>
								</li>
							);
						})}
					</ul>
				</div>
				<div className={`lg:col-span-7 ${flip ? "lg:order-1" : ""}`}>
					<CaseMedia c={c} />
				</div>
			</div>

			<div className="pd-pdr mt-10 grid gap-px border border-[color:var(--line)] bg-[color:var(--line)] md:grid-cols-3">
				<div>
					<p className="pd-mono pd-eyebrow">The problem</p>
					<p className="mt-3">{c.problem}</p>
				</div>
				<div>
					<p className="pd-mono pd-eyebrow">What I did</p>
					<ul className="pd-list mt-3">
						{c.did.map((d) => (
							<li key={d}>{d}</li>
						))}
					</ul>
				</div>
				<div>
					<p className="pd-mono pd-eyebrow">What came of it</p>
					<ul className="pd-list mt-3">
						{c.results.map((d) => (
							<li key={d}>{d}</li>
						))}
					</ul>
				</div>
			</div>

			<div className="pd-lens mt-4">
				<LensTabs admissionsLabel="Why it matters" engineeringLabel="Under the hood" />
				<div className="pd-only-admissions">
					<ul className="pd-lens-body pd-serif">
						{c.significance.map((s) => (
							<li key={s}>{s}</li>
						))}
					</ul>
				</div>
				<div className="pd-only-engineering">
					<ul className="pd-lens-body pd-lens-eng">
						{c.engineering.map((s) => (
							<li key={s}>{s}</li>
						))}
					</ul>
					{c.engineeringNote && <p className="pd-mono pd-note">{c.engineeringNote}</p>}
				</div>
				<div className="pd-skillrow">
					<span className="pd-mono">Skills shown</span>
					{c.skills.map((id) => (
						<a key={id} href="#skills" className="pd-skilltag">
							{skills.find((s) => s.id === id)?.short}
						</a>
					))}
				</div>
			</div>
		</article>
	);
}

function CaseMedia({ c }: { c: CaseStudy }) {
	const m = c.media;
	if (m.kind === "images") {
		const [first, ...rest] = m.items;
		return (
			<div className="grid gap-3">
				<figure className="pd-frame">
					<Image src={first.src} alt={first.alt} width={first.width} height={first.height} className="h-auto w-full" sizes="(min-width: 1024px) 640px, 100vw" />
					<figcaption className="pd-mono pd-caption">{first.caption}</figcaption>
				</figure>
				{rest.map((r) => (
					<figure key={r.src} className="pd-frame">
						<Image src={r.src} alt={r.alt} width={r.width} height={r.height} className="h-auto w-full" sizes="(min-width: 1024px) 640px, 100vw" />
						<figcaption className="pd-mono pd-caption">{r.caption}</figcaption>
					</figure>
				))}
			</div>
		);
	}
	if (m.kind === "video+image") {
		return (
			<div className="grid gap-3">
				<figure className="pd-frame">
					<div className="relative aspect-video w-full bg-black">
						<iframe
							src={`https://www.youtube-nocookie.com/embed/${m.youtubeId}`}
							title={m.videoTitle}
							loading="lazy"
							allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
							allowFullScreen
							className="absolute inset-0 h-full w-full"
						/>
					</div>
					<figcaption className="pd-mono pd-caption">The 401-point match, allied with 12808 ReVamped Robotics.</figcaption>
				</figure>
				<figure className="pd-frame">
					<Image src={m.image.src} alt={m.image.alt} width={m.image.width} height={m.image.height} className="h-auto w-full" sizes="(min-width: 1024px) 640px, 100vw" />
					<figcaption className="pd-mono pd-caption">{m.image.caption}</figcaption>
				</figure>
			</div>
		);
	}
	if (m.kind === "flow") return <AimFlow />;
	return <MathPlate />;
}

/** DECODE: the aiming loop as a schematic. */
function AimFlow() {
	const steps = [
		{ k: "Sense", d: "Odometry every loop; a camera fix whenever an AprilTag is in view." },
		{ k: "Fuse", d: "A Kalman filter merges them. Late camera frames correct the moment they were taken." },
		{ k: "Aim", d: "Turret turns to the goal; the flywheel holds speed as the battery drains." },
		{ k: "Fire", d: "Shoots once the robot's footprint is inside a legal launch zone; stops if it leaves." },
	];
	return (
		<figure className="pd-schematic">
			<div className="pd-mono flex items-center justify-between text-[11px] uppercase tracking-[0.14em] text-[color:var(--on-night-dim)]">
				<span>Fig. 3 · Aiming loop</span>
				<span>Runs every loop, all match</span>
			</div>
			<ol className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
				{steps.map((s, i) => (
					<li key={s.k} className="pd-sch-step">
						<span className="pd-mono text-[11px] text-[color:var(--signal)]">0{i + 1}</span>
						<span className="pd-sch-k">{s.k}</span>
						<span className="text-[14px] leading-snug text-[color:var(--on-night-dim)]">{s.d}</span>
					</li>
				))}
			</ol>
			<div className="pd-mono mt-5 flex items-center gap-3 text-[11px] text-[color:var(--on-night-dim)]">
				<span className="pd-sch-loop" aria-hidden />
				<span>Output feeds back into the next loop&apos;s odometry</span>
			</div>
			<figcaption className="sr-only">
				The robot&apos;s aiming loop: sense position, fuse odometry and camera in a Kalman filter, aim the turret and hold
				flywheel speed, fire only inside a legal launch zone.
			</figcaption>
		</figure>
	);
}

/** Research: a chip-firing tree and the Gozinta result, drawn. */
function MathPlate() {
	// A binary tree (k = 2), three levels, with the root's self-loop.
	const nodes = [
		{ x: 200, y: 70, c: 3 },
		{ x: 110, y: 148, c: 2 },
		{ x: 290, y: 148, c: 2 },
		{ x: 60, y: 226, c: 1 },
		{ x: 160, y: 226, c: 1 },
		{ x: 240, y: 226, c: 1 },
		{ x: 340, y: 226, c: 1 },
	];
	const edges = [
		[0, 1],
		[0, 2],
		[1, 3],
		[1, 4],
		[2, 5],
		[2, 6],
	];
	return (
		<div className="grid gap-3 sm:grid-cols-5">
			<figure className="pd-frame pd-plate sm:col-span-3">
				<svg viewBox="0 0 400 284" role="img" aria-labelledby="chip-t" className="h-auto w-full">
					<title id="chip-t">Illustration of chip-firing on a binary tree with a self-loop at the root.</title>
					<path d="M190 55 C 168 8, 232 8, 210 55" fill="none" stroke="var(--cobalt)" strokeWidth="1.5" />
					{edges.map(([a, b]) => (
						<line key={`${a}-${b}`} x1={nodes[a].x} y1={nodes[a].y} x2={nodes[b].x} y2={nodes[b].y} stroke="var(--ink)" strokeOpacity=".35" strokeWidth="1.2" />
					))}
					{[3, 4, 5, 6].map((i) => (
						<g key={i}>
							<line x1={nodes[i].x} y1={nodes[i].y} x2={nodes[i].x - 16} y2={nodes[i].y + 40} stroke="var(--ink)" strokeOpacity=".18" strokeDasharray="3 3" />
							<line x1={nodes[i].x} y1={nodes[i].y} x2={nodes[i].x + 16} y2={nodes[i].y + 40} stroke="var(--ink)" strokeOpacity=".18" strokeDasharray="3 3" />
						</g>
					))}
					{nodes.map((n, i) => (
						<g key={i}>
							<circle cx={n.x} cy={n.y} r="17" fill="var(--paper)" stroke="var(--ink)" strokeWidth="1.4" />
							{Array.from({ length: n.c }).map((_, j) => (
								<circle key={j} cx={n.x - (n.c - 1) * 4.5 + j * 9} cy={n.y} r="3.4" fill="var(--cobalt)" />
							))}
						</g>
					))}
				</svg>
				<figcaption className="pd-mono pd-caption">Fig. 4a · Chip-firing on a k-ary tree (k = 2 shown; illustrative)</figcaption>
			</figure>
			<figure className="pd-frame pd-plate flex flex-col justify-between sm:col-span-2">
				<div className="p-5">
					<p className="pd-mono pd-eyebrow">Gozinta boxes: max boxes</p>
					<div className="mt-4 grid grid-cols-2 gap-4">
						<div>
							<span className="pd-bignum">4</span>
							<span className="pd-mono block text-[12px] text-[color:var(--mute)]">in 2 dimensions</span>
						</div>
						<div>
							<span className="pd-bignum">3</span>
							<span className="pd-mono block text-[12px] text-[color:var(--mute)]">in 3 or more</span>
						</div>
					</div>
					<svg viewBox="0 0 160 80" aria-hidden className="mt-5 h-auto w-full max-w-[220px]">
						<rect x="6" y="10" width="70" height="60" fill="none" stroke="var(--ink)" strokeWidth="1.4" />
						<rect x="18" y="20" width="46" height="40" fill="none" stroke="var(--cobalt)" strokeWidth="1.4" />
						<rect x="88" y="16" width="60" height="50" fill="none" stroke="var(--cobalt)" strokeWidth="1.4" />
						<rect x="98" y="24" width="40" height="34" fill="none" stroke="var(--ink)" strokeWidth="1.4" />
					</svg>
				</div>
				<figcaption className="pd-mono pd-caption">Fig. 4b · Each box appears to go inside the other</figcaption>
			</figure>
		</div>
	);
}
