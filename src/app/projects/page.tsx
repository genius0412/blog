import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import {
	contributions,
	contributionsIntro,
	handsOnIntro,
	handsOnSections,
	highlights,
} from "@/content/handsOn";
import { getDsimStats } from "@/lib/dsimStats";
import FadeIn from "@/components/motion/FadeIn";
import ProjectCard from "@/components/handsOn/ProjectCard";
import { categoryStyle } from "@/components/ui/categoryStyle";
import Footer from "@/components/Footer";
import { pageMetadata } from "@/lib/seo";

// The hands-on project portfolio (content: src/content/handsOn.ts). Depth on
// the things I built, for reviewers who asked for exactly that, as opposed to
// /portfolio's overview of everything.

export const metadata: Metadata = pageMetadata({
	title: handsOnIntro.title,
	description:
		"Robots, a driving simulator used by thousands of FTC students, and accessibility tools that Dohun Kim designed, built and programmed, with screenshots, CAD, video, and what he did on each.",
	path: "/projects",
});

export default async function ProjectsPage() {
	const stats = await getDsimStats();
	const tiles = highlights.flatMap((h) => {
		if ("value" in h) return [{ value: h.value, label: h.label, href: h.href }];
		if (!stats) return []; // no stale numbers: leave live tiles out
		const n = h.live === "dsimUsers" ? stats.users : stats.games;
		return [{ value: n.toLocaleString("en-US"), label: h.label, href: h.href }];
	});
	const index = handsOnSections.flatMap((s) => s.projects.map((p) => ({ p, cs: categoryStyle[s.style] })));

	return (
		<>
			<main id="main-content" tabIndex={-1} className="mx-auto max-w-4xl px-5 sm:px-8">
				<section aria-labelledby="page-title" className="pb-10 pt-12 sm:pt-16">
					<h1 id="page-title" className="font-serif text-4xl font-semibold text-ink sm:text-5xl">
						{handsOnIntro.title}
					</h1>
					<p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted">{handsOnIntro.lead}</p>

					<h2 className="mt-9 font-sans text-xs font-semibold uppercase tracking-wider text-muted">At a glance</h2>
					<ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
						{tiles.map((t) => (
							<li key={t.label}>
								<a
									href={t.href}
									className="flex h-full flex-col rounded-xl border border-border bg-surface p-4 shadow-soft transition-colors hover:border-accent/50"
								>
									<span className="font-serif text-2xl font-semibold text-accent sm:text-3xl">{t.value}</span>
									<span className="mt-1 text-sm leading-snug text-muted">{t.label}</span>
								</a>
							</li>
						))}
					</ul>

					<h2 className="mt-10 font-sans text-xs font-semibold uppercase tracking-wider text-muted">
						Projects on this page
					</h2>
					<ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
						{index.map(({ p, cs }) => {
							const Icon = cs.Icon;
							return (
								<li key={p.id}>
									<a
										href={`#${p.id}`}
										className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-surface shadow-soft transition-shadow hover:shadow-lift"
									>
										<span className={`relative block aspect-[16/10] w-full overflow-hidden border-b border-border ${cs.bg}`}>
											{p.thumb ? (
												<Image
													src={p.thumb.src}
													alt=""
													fill
													sizes="(min-width: 896px) 280px, (min-width: 640px) 33vw, 50vw"
													className="object-cover"
												/>
											) : (
												<span className={`flex h-full items-center justify-center ${cs.text}`}>
													<Icon className="h-9 w-9" aria-hidden />
												</span>
											)}
										</span>
										<span className="flex flex-1 flex-col p-3">
											<span className="text-sm font-semibold leading-snug text-ink group-hover:text-accent">
												{p.title.split(":")[0]}
											</span>
											<span className="mt-0.5 text-xs text-muted">{p.dates}</span>
										</span>
									</a>
								</li>
							);
						})}
					</ul>
				</section>

				{handsOnSections.map((section) => {
					const cs = categoryStyle[section.style];
					const Icon = cs.Icon;
					return (
						<section
							key={section.id}
							id={section.id}
							tabIndex={-1}
							aria-labelledby={`${section.id}-heading`}
							className="scroll-mt-24 border-t border-border py-12"
						>
							<FadeIn>
								<div className="flex items-center gap-3">
									<span
										aria-hidden
										className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${cs.border} ${cs.bg} ${cs.text}`}
									>
										<Icon className="h-5 w-5" />
									</span>
									<div>
										<h2 id={`${section.id}-heading`} className="font-serif text-2xl font-semibold text-ink sm:text-3xl">
											{section.label}
										</h2>
										<p className="text-muted">{section.tagline}</p>
									</div>
								</div>
							</FadeIn>
							<div className="mt-8 space-y-10">
								{section.projects.map((p) => (
									<ProjectCard key={p.id} project={p} cs={cs} />
								))}
							</div>
						</section>
					);
				})}

				<section
					id="contributions"
					tabIndex={-1}
					aria-labelledby="contributions-heading"
					className="scroll-mt-24 border-t border-border py-12"
				>
					<FadeIn>
						<h2 id="contributions-heading" className="font-serif text-2xl font-semibold text-ink sm:text-3xl">
							{contributionsIntro.label}
						</h2>
						<p className="text-muted">{contributionsIntro.tagline}</p>
					</FadeIn>
					<ul className="mt-6 divide-y divide-border/70 rounded-2xl border border-border bg-surface px-5 shadow-soft">
						{contributions.map((c) => (
							<li key={c.title} className="py-4">
								<div className="flex flex-wrap items-baseline justify-between gap-x-3">
									<span className="font-semibold text-ink">{c.title}</span>
									<span className="text-sm text-muted">{c.role}</span>
								</div>
								<p className="mt-1 leading-relaxed text-ink">{c.description}</p>
								{c.link ? (
									<a
										href={c.link.href}
										target="_blank"
										rel="noopener noreferrer"
										className="mt-1 inline-flex items-center gap-0.5 text-sm font-medium text-accent hover:underline"
									>
										{c.link.label}
										<FiArrowUpRight className="h-3.5 w-3.5" />
									</a>
								) : null}
							</li>
						))}
					</ul>
					<p className="mt-8 text-muted">
						Research, competitions, music and everything else are on the{" "}
						<Link href="/portfolio" className="font-medium text-accent hover:underline">
							full portfolio
						</Link>
						.
					</p>
				</section>
			</main>
			<Footer />
		</>
	);
}
