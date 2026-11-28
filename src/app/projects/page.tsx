import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiArrowUpRight, FiAward } from "react-icons/fi";
import {
	contributions,
	contributionsIntro,
	handsOnIntro,
	handsOnSections,
	type HandsOnProject,
	type ProjectMedia,
} from "@/content/handsOn";
import { dsimStatBadges, getDsimStats } from "@/lib/dsimStats";
import FadeIn from "@/components/motion/FadeIn";
import LinkList from "@/components/ui/LinkList";
import Pill from "@/components/ui/Pill";
import { categoryStyle } from "@/components/ui/categoryStyle";
import Footer from "@/components/Footer";
import { pageMetadata } from "@/lib/seo";

// The hands-on project portfolio (content: src/content/handsOn.ts). Depth on
// the things I built, for readers who asked for exactly that, as opposed to
// /portfolio's overview of everything.

export const metadata: Metadata = pageMetadata({
	title: handsOnIntro.title,
	description:
		"Robots Dohun Kim designed and programmed for FIRST Tech Challenge, and software he built: CAD, code, video and live products, with what he did on each.",
	path: "/projects",
});

function Media({ media }: { media: ProjectMedia }) {
	return (
		<figure className="mt-4">
			{media.kind === "image" ? (
				<Image
					src={media.src}
					width={media.width}
					height={media.height}
					alt={media.alt}
					sizes="(min-width: 1024px) 896px, 100vw"
					className="w-full rounded-xl border border-border"
				/>
			) : (
				<div className="aspect-video w-full overflow-hidden rounded-xl border border-border bg-ink/5">
					<iframe
						src={`https://www.youtube-nocookie.com/embed/${media.id}`}
						title={media.title}
						loading="lazy"
						allow="encrypted-media; picture-in-picture; fullscreen"
						allowFullScreen
						className="h-full w-full"
					/>
				</div>
			)}
			<figcaption className="mt-2 text-sm text-muted">{media.caption}</figcaption>
		</figure>
	);
}

function Label({ children }: { children: string }) {
	return <h4 className="mt-5 font-sans text-xs font-semibold uppercase tracking-wider text-muted">{children}</h4>;
}

async function ProjectCard({ project, barL }: { project: HandsOnProject; barL: string }) {
	const stats = project.liveStats === "dsim" ? await getDsimStats() : null;
	return (
		<article
			id={project.id}
			aria-labelledby={`${project.id}-title`}
			className={`scroll-mt-24 rounded-2xl border border-l-4 border-border ${barL} bg-surface p-5 shadow-soft sm:p-7`}
		>
			<div className="flex flex-wrap items-baseline justify-between gap-x-3">
				<h3 id={`${project.id}-title`} className="font-serif text-xl font-semibold text-ink sm:text-2xl">
					{project.title}
				</h3>
				<span className="text-sm text-muted">{project.dates}</span>
			</div>
			<p className="mt-1 text-sm text-muted">{project.context}</p>
			{stats ? (
				<div className="mt-3 flex flex-wrap gap-2">
					{dsimStatBadges(stats).map((b) => (
						<Pill key={b} accent>
							{b}
						</Pill>
					))}
				</div>
			) : null}

			{project.media ? <Media media={project.media} /> : null}

			<p className="mt-4 leading-relaxed text-ink">{project.summary}</p>

			<Label>What I did</Label>
			<p className="mt-1.5 leading-relaxed text-ink">{project.role}</p>

			{project.built?.length ? (
				<>
					<Label>What I built</Label>
					<ul className="mt-1.5 list-disc space-y-1.5 pl-5 leading-relaxed text-ink marker:text-muted">
						{project.built.map((b) => (
							<li key={b}>{b}</li>
						))}
					</ul>
				</>
			) : null}

			{project.results?.length ? (
				<>
					<Label>Results</Label>
					<ul className="mt-1.5 space-y-1.5">
						{project.results.map((r) => (
							<li key={r} className="flex gap-2 leading-relaxed text-ink">
								<FiAward className="mt-1 h-4 w-4 shrink-0 text-accent" aria-hidden />
								<span>{r}</span>
							</li>
						))}
					</ul>
				</>
			) : null}

			<div className="mt-5 flex flex-wrap gap-2">
				{project.tools.map((t) => (
					<Pill key={t}>{t}</Pill>
				))}
			</div>

			<div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
				<LinkList links={project.links} />
				{project.detailHref ? (
					<Link
						href={project.detailHref}
						className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:gap-1.5"
					>
						Full write-up
						<FiArrowRight className="h-4 w-4 transition-all" />
					</Link>
				) : null}
			</div>
		</article>
	);
}

export default function ProjectsPage() {
	const jump = [
		...handsOnSections.map((s) => ({ id: s.id, label: s.label })),
		{ id: "contributions", label: contributionsIntro.label },
	];
	return (
		<>
			<main id="main-content" tabIndex={-1} className="mx-auto max-w-4xl px-5 sm:px-8">
				<section className="pb-6 pt-12 sm:pt-16">
					<h1 className="font-serif text-4xl font-semibold text-ink sm:text-5xl">{handsOnIntro.title}</h1>
					<p className="mt-3 max-w-3xl text-lg leading-relaxed text-muted">{handsOnIntro.lead}</p>
					<nav aria-label="Sections" className="mt-6 flex flex-wrap gap-2">
						{jump.map((j) => (
							<a
								key={j.id}
								href={`#${j.id}`}
								className="rounded-full border border-border bg-surface px-3 py-1 text-sm text-muted transition-colors hover:border-accent hover:text-accent"
							>
								{j.label}
							</a>
						))}
					</nav>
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
							className="scroll-mt-24 border-t border-border py-10"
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
										<h2 id={`${section.id}-heading`} className="font-serif text-2xl font-semibold text-ink">
											{section.label}
										</h2>
										<p className="text-muted">{section.tagline}</p>
									</div>
								</div>
							</FadeIn>
							<div className="mt-6 space-y-6">
								{section.projects.map((p) => (
									<ProjectCard key={p.id} project={p} barL={cs.barL} />
								))}
							</div>
						</section>
					);
				})}

				<section
					id="contributions"
					tabIndex={-1}
					aria-labelledby="contributions-heading"
					className="scroll-mt-24 border-t border-border py-10"
				>
					<FadeIn>
						<h2 id="contributions-heading" className="font-serif text-2xl font-semibold text-ink">
							{contributionsIntro.label}
						</h2>
						<p className="text-muted">{contributionsIntro.tagline}</p>
					</FadeIn>
					<ul className="mt-5 divide-y divide-border/70 rounded-2xl border border-border bg-surface px-5 shadow-soft">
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
