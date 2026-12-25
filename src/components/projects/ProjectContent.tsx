// One project's write-up: the work first (screenshots, CAD, video), then why,
// what I did and what came of it. Shared by the standalone page and the pop-up.

import Image from "next/image";
import Link from "next/link";
import Markdown from "markdown-to-jsx";
import type { HandsOnProject, ProjectImage, ProjectMedia } from "@/content/handsOn";
import { loadDetail } from "@/content/mdx";
import { getDsimStats } from "@/lib/dsimStats";

const sentenceCase = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

const textLink = "text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink";

/** The sections of a project's MDX write-up, without its opening summary (the
 *  page above has already said that). Empty when there are no sections. */
function deeperSections(id: string): string {
	const body = loadDetail("projects", id)?.body ?? "";
	const start = body.search(/^## /m);
	return start === -1 ? "" : body.slice(start);
}

export default async function ProjectContent({ p, inModal = false }: { p: HandsOnProject; inModal?: boolean }) {
	const stats = p.liveStats === "dsim" ? await getDsimStats() : null;
	const media = [p.cover, ...(p.media ?? [])].filter(Boolean) as ProjectMedia[];
	const deeper = deeperSections(p.id);
	const meta = [p.dates, sentenceCase(p.role), p.context].filter(Boolean).join(" · ");

	return (
		<article className="font-sans text-ink">
			<h1 className="pr-10 font-sans text-[28px] font-semibold leading-tight tracking-[-0.02em] sm:text-[34px]">{p.title}</h1>
			<p className="mt-2 text-[15px] text-muted">{meta}</p>
			<p className="mt-5 max-w-[62ch] text-[18px] leading-[1.55]">{p.tagline}</p>
			{stats && (
				<p className="mt-2 text-[15px] text-muted">
					{stats.users.toLocaleString("en-US")} players and {stats.games.toLocaleString("en-US")} matches so far.
				</p>
			)}
			{p.links.length > 0 && (
				<p className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
					{p.links.map((l) => (
						<a key={l.href} href={l.href} target="_blank" rel="noreferrer" className={textLink}>
							{l.label} ↗
						</a>
					))}
				</p>
			)}

			{media.length > 0 && (
				<div className="mt-8 grid gap-8">
					{media.map((m, i) => (
						<Media key={i} m={m} />
					))}
				</div>
			)}

			<div className="mt-10 grid max-w-[62ch] gap-7 text-[16px] leading-[1.65]">
				{p.why && (
					<section>
						<h2 className="font-sans text-[16px] font-semibold">Why</h2>
						<p className="mt-1.5">{p.why}</p>
					</section>
				)}
				<section>
					<h2 className="font-sans text-[16px] font-semibold">What I did</h2>
					<List items={p.did} />
				</section>
				{p.results && p.results.length > 0 && (
					<section>
						<h2 className="font-sans text-[16px] font-semibold">What came of it</h2>
						<List items={p.results} />
					</section>
				)}
				{/* A project with a longer MDX write-up explains itself there instead. */}
				{!deeper && (p.howItWorks || p.howItWorksNote) && (
					<section>
						<h2 className="font-sans text-[16px] font-semibold">How it works</h2>
						{p.howItWorks ? <List items={p.howItWorks} /> : <p className="mt-1.5">{p.howItWorksNote}</p>}
					</section>
				)}
				{p.thread && (
					<p>
						{p.thread.text}{" "}
						{/* In the pop-up, swap projects in place so closing it still returns to
						    the gallery. On a standalone page, a plain link loads the next page
						    whole instead of opening it as a pop-up over this one. */}
						{inModal ? (
							<Link href={`/projects/${p.thread.id}`} replace className={textLink}>
								{p.thread.label}
							</Link>
						) : (
							<a href={`/projects/${p.thread.id}`} className={textLink}>
								{p.thread.label}
							</a>
						)}
					</p>
				)}
				<p className="text-[15px] text-muted">Built with {p.tools.join(", ")}.</p>
			</div>

			{deeper && (
				<div className="prose-warm mt-12 !max-w-[68ch] border-t border-border pt-2 prose-headings:font-sans prose-strong:text-ink">
					<Markdown>{deeper}</Markdown>
				</div>
			)}
		</article>
	);
}

function List({ items }: { items: string[] }) {
	return (
		<ul className="mt-1.5 list-disc space-y-1.5 pl-5 marker:text-muted">
			{items.map((d) => (
				<li key={d}>{d}</li>
			))}
		</ul>
	);
}

const frame = "overflow-hidden rounded-[6px] border border-ink/10 bg-white";
const caption = "mt-2.5 text-[14px] leading-snug text-muted";

function Credit({ credit }: { credit: ProjectImage["credit"] }) {
	if (!credit) return null;
	const link = "text-muted underline decoration-ink/20 underline-offset-2 hover:text-ink";
	return (
		<span className="text-muted">
			<a href={credit.href} target="_blank" rel="noreferrer" className={link}>
				Photo: {credit.by}
			</a>
			,{" "}
			<a href={credit.license.href} target="_blank" rel="noreferrer license" className={link}>
				{credit.license.label}
			</a>
		</span>
	);
}

function Media({ m }: { m: ProjectMedia }) {
	if (m.kind === "image") {
		return (
			<figure className={m.narrow ? "max-w-[420px]" : undefined}>
				<div className={frame}>
					<Image src={m.src} alt={m.alt} width={m.width} height={m.height} className="h-auto w-full" sizes="(min-width: 900px) 820px, 100vw" />
				</div>
				<figcaption className={caption}>
					{m.caption} <Credit credit={m.credit} />
				</figcaption>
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
				<figcaption className={caption}>{m.caption}</figcaption>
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
									sizes={n >= 4 ? "(min-width: 768px) 210px, 50vw" : "(min-width: 640px) 410px, 100vw"}
								/>
							</div>
							<p className="mt-2.5 text-[14px] leading-snug">
								<span className="font-medium text-ink">{it.label}.</span> <span className="text-muted">{it.note}</span> <Credit credit={it.credit} />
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
						<span className="tabular-nums text-muted">{i + 1}.</span> <span className="font-medium">{s.label}</span>
						<p className="mt-1 text-muted">{s.detail}</p>
					</li>
				))}
			</ol>
			{m.caption && <figcaption className="mt-5 border-t border-border pt-3 text-[14px] text-muted">{m.caption}</figcaption>}
		</figure>
	);
}
