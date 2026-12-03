import Link from "next/link";
import { FiArrowRight, FiAward, FiChevronDown, FiCornerDownRight, FiLock } from "react-icons/fi";
import type { HandsOnProject } from "@/content/handsOn";
import { getDsimStats } from "@/lib/dsimStats";
import LinkList from "@/components/ui/LinkList";
import Pill from "@/components/ui/Pill";
import type { CategoryStyle } from "@/components/ui/categoryStyle";
import ProjectMedia from "./ProjectMedia";

// One project on /projects, ordered for a reviewer skimming several:
// what it is → the work itself (picture/video/diagram) → why, what I did,
// what came of it → depth on demand → tools and public links to verify.

function Label({ children, id }: { children: string; id?: string }) {
	return (
		<h4 id={id} className="font-sans text-xs font-semibold uppercase tracking-wider text-muted">
			{children}
		</h4>
	);
}

const count = (n: number) => n.toLocaleString("en-US");

export default async function ProjectCard({ project, cs }: { project: HandsOnProject; cs: CategoryStyle }) {
	const stats = project.liveStats === "dsim" ? await getDsimStats() : null;
	const hasAside = Boolean(stats || project.results?.length);

	return (
		<article
			id={project.id}
			tabIndex={-1}
			aria-labelledby={`${project.id}-title`}
			className={`scroll-mt-24 rounded-2xl border border-l-4 border-border ${cs.barL} bg-surface p-5 shadow-soft sm:p-8`}
		>
			<header>
				<p className={`text-sm font-medium ${cs.text}`}>{project.context}</p>
				<h3 id={`${project.id}-title`} className="mt-1 font-serif text-2xl font-semibold leading-tight text-ink sm:text-[1.75rem]">
					{project.title}
				</h3>
				<p className="mt-2 text-lg leading-relaxed text-ink/85">{project.tagline}</p>
				<dl className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted">
					<div>
						<dt className="sr-only">When</dt>
						<dd>{project.dates}</dd>
					</div>
					<div>
						<dt className="sr-only">My role</dt>
						<dd className="font-medium text-ink">{project.role}</dd>
					</div>
					{project.badges?.length ? (
						<div className="flex flex-wrap gap-2">
							<dt className="sr-only">Highlights</dt>
							{project.badges.map((b) => (
								<dd key={b}>
									<Pill accent>{b}</Pill>
								</dd>
							))}
						</div>
					) : null}
				</dl>
			</header>

			{project.cover ? (
				<div className="mt-6">
					<ProjectMedia media={project.cover} />
				</div>
			) : null}

			<div className={`mt-7 grid gap-7 ${hasAside ? "md:grid-cols-[minmax(0,1fr)_17rem]" : ""}`}>
				<div className="space-y-6">
					{project.why ? (
						<section>
							<Label>Why it exists</Label>
							<p className="mt-2 leading-relaxed text-ink">{project.why}</p>
						</section>
					) : null}
					<section>
						<Label>What I did</Label>
						<ul className="mt-2 list-disc space-y-2 pl-5 leading-relaxed text-ink marker:text-muted">
							{project.did.map((d) => (
								<li key={d}>{d}</li>
							))}
						</ul>
					</section>
				</div>

				{hasAside ? (
					<aside aria-labelledby={`${project.id}-results`} className="self-start rounded-xl border border-border bg-bg p-4 sm:p-5">
						<Label id={`${project.id}-results`}>Results</Label>
						{stats ? (
							<div className="mt-3 grid grid-cols-2 gap-3 border-b border-border pb-4">
								<p>
									<span className="block font-serif text-2xl font-semibold text-accent">{count(stats.users)}</span>
									<span className="text-xs text-muted">players</span>
								</p>
								<p>
									<span className="block font-serif text-2xl font-semibold text-accent">{count(stats.games)}</span>
									<span className="text-xs text-muted">matches played</span>
								</p>
							</div>
						) : null}
						{project.results?.length ? (
							<ul className={`space-y-2.5 ${stats ? "mt-4" : "mt-3"}`}>
								{project.results.map((r) => (
									<li key={r} className="flex gap-2 text-sm leading-relaxed text-ink">
										<FiAward className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
										<span>{r}</span>
									</li>
								))}
							</ul>
						) : null}
					</aside>
				) : null}
			</div>

			{project.media?.length ? (
				<div className="mt-7 space-y-6">
					{project.media.map((m, i) => (
						<ProjectMedia key={i} media={m} />
					))}
				</div>
			) : null}

			{project.thread ? (
				<p className="mt-7 flex gap-3 rounded-xl border border-violet-200 bg-violet-50/60 p-4 leading-relaxed text-ink">
					<FiCornerDownRight className="mt-1 h-4 w-4 shrink-0 text-violet-700" aria-hidden />
					<span>
						{project.thread.text}{" "}
						<a href={project.thread.href} className="font-medium text-violet-800 underline-offset-2 hover:underline">
							{project.thread.label}
						</a>
					</span>
				</p>
			) : null}

			{project.howItWorks?.length ? (
				<details className="group mt-7 rounded-xl border border-border bg-bg/60">
					<summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-xl px-4 py-3 font-medium text-ink [&::-webkit-details-marker]:hidden">
						<span>How it works: technical details</span>
						<FiChevronDown
							aria-hidden
							className="h-4 w-4 shrink-0 text-muted transition-transform group-open:rotate-180 motion-reduce:transition-none"
						/>
					</summary>
					<ul className="list-disc space-y-2 px-4 pb-4 pl-9 leading-relaxed text-ink marker:text-muted">
						{project.howItWorks.map((h) => (
							<li key={h}>{h}</li>
						))}
					</ul>
				</details>
			) : null}

			{project.howItWorksNote ? (
				<p className="mt-7 flex gap-3 rounded-xl border border-dashed border-border p-4 text-sm leading-relaxed text-muted">
					<FiLock className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
					<span>{project.howItWorksNote}</span>
				</p>
			) : null}

			<div className="mt-7 border-t border-border pt-5">
				<ul className="flex flex-wrap gap-2" aria-label="Tools">
					{project.tools.map((t) => (
						<li key={t}>
							<Pill>{t}</Pill>
						</li>
					))}
				</ul>
				<div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
					<LinkList links={project.links} />
					{project.detailHref ? (
						<Link
							href={project.detailHref}
							className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:gap-1.5"
						>
							Full write-up
							<FiArrowRight className="h-4 w-4 transition-all" aria-hidden />
						</Link>
					) : null}
				</div>
			</div>
		</article>
	);
}
