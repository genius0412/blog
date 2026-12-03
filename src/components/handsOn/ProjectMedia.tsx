import Image from "next/image";
import { FiArrowDown, FiArrowRight } from "react-icons/fi";
import type { ProjectImage, ProjectMedia as Media } from "@/content/handsOn";

// Screenshots, CAD, video and diagrams for a /projects card. Images link to
// the full-size file so a reviewer can zoom into CAD or a UI without any
// client-side lightbox.

function Shot({ img, sizes }: { img: ProjectImage; sizes: string }) {
	return (
		<a
			href={img.src}
			target="_blank"
			rel="noopener noreferrer"
			className="block overflow-hidden rounded-xl border border-border bg-white transition-shadow hover:shadow-lift"
		>
			<Image src={img.src} width={img.width} height={img.height} alt={img.alt} sizes={sizes} className="h-auto w-full" />
			<span className="sr-only"> (opens the full-size image in a new tab)</span>
		</a>
	);
}

export default function ProjectMedia({ media }: { media: Media }) {
	if (media.kind === "image") {
		return (
			<figure>
				<Shot img={media} sizes="(min-width: 1024px) 896px, 100vw" />
				<figcaption className="mt-2 text-sm leading-relaxed text-muted">{media.caption}</figcaption>
			</figure>
		);
	}

	if (media.kind === "youtube") {
		return (
			<figure>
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
				<figcaption className="mt-2 text-sm leading-relaxed text-muted">{media.caption}</figcaption>
			</figure>
		);
	}

	if (media.kind === "gallery") {
		const four = media.items.length >= 4;
		return (
			<figure>
				<ol className={`grid gap-4 ${four ? "grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-2"}`}>
					{media.items.map((item) => (
						<li key={item.src}>
							<Shot img={item} sizes={four ? "(min-width: 1024px) 210px, 50vw" : "(min-width: 1024px) 440px, (min-width: 640px) 50vw, 100vw"} />
							<p className="mt-2 text-sm font-semibold text-ink">{item.label}</p>
							<p className="mt-0.5 text-sm leading-relaxed text-muted">{item.note}</p>
						</li>
					))}
				</ol>
				{media.caption ? <figcaption className="mt-3 text-sm text-muted">{media.caption}</figcaption> : null}
			</figure>
		);
	}

	// flow: a numbered pipeline, read left to right (top to bottom on phones)
	return (
		<figure className="rounded-xl border border-amber-200 bg-amber-50/60 p-4 sm:p-5">
			<p className="font-sans text-xs font-semibold uppercase tracking-wider text-amber-800">{media.title}</p>
			<ol className="mt-3 grid gap-3 lg:grid-cols-4 lg:gap-5">
				{media.steps.map((step, i) => (
					<li key={step.label} className="relative rounded-lg border border-amber-200 bg-white p-3.5">
						<div className="flex items-center gap-2">
							<span
								aria-hidden
								className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-100 text-xs font-semibold text-amber-800"
							>
								{i + 1}
							</span>
							<span className="font-semibold text-ink">{step.label}</span>
						</div>
						<p className="mt-1.5 text-sm leading-relaxed text-ink/80">{step.detail}</p>
						{i < media.steps.length - 1 ? (
							<>
								<FiArrowRight
									aria-hidden
									className="absolute -right-[1.05rem] top-1/2 hidden h-4 w-4 -translate-y-1/2 text-amber-700 lg:block"
								/>
								<FiArrowDown
									aria-hidden
									className="absolute -bottom-[0.9rem] left-1/2 h-4 w-4 -translate-x-1/2 text-amber-700 lg:hidden"
								/>
							</>
						) : null}
					</li>
				))}
			</ol>
			{media.caption ? <figcaption className="mt-3 text-sm text-amber-900/80">{media.caption}</figcaption> : null}
		</figure>
	);
}
