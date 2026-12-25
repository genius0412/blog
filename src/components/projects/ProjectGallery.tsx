"use client";

// The /projects gallery: theme filters over the tiles. "All" shows the three
// featured projects large, then the rest; a theme shows its projects in an even
// grid. The server renders "All", so every project is there without JavaScript.

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
// Types only: the write-ups themselves stay out of the client bundle.
import type { HandsOnProject, ThemeId } from "@/content/handsOn";

export type GalleryItem = Pick<
	HandsOnProject,
	"id" | "name" | "summary" | "role" | "themes" | "featured" | "thumb" | "thumbText" | "noPage"
>;

type Theme = { id: ThemeId; label: string };
type Filter = ThemeId | "all";

export default function ProjectGallery({ items, themes }: { items: GalleryItem[]; themes: readonly Theme[] }) {
	const [filter, setFilter] = useState<Filter>("all");

	// The filter lives in the URL (?theme=web) so a filtered view can be linked to
	// and survives leaving the page and coming back. Read after mount, which keeps
	// the page itself static.
	useEffect(() => {
		const t = new URLSearchParams(window.location.search).get("theme");
		if (themes.some((x) => x.id === t)) setFilter(t as ThemeId);
	}, [themes]);

	const choose = (f: Filter) => {
		setFilter(f);
		window.history.replaceState(null, "", f === "all" ? "/projects" : `/projects?theme=${f}`);
	};

	const count = (f: Filter) => (f === "all" ? items.length : items.filter((i) => i.themes.includes(f)).length);
	const shown = filter === "all" ? items.filter((i) => !i.featured) : items.filter((i) => i.themes.includes(filter));
	const featured = items.filter((i) => i.featured);

	return (
		<>
			<div role="group" aria-label="Filter projects by theme" className="mt-9 flex flex-wrap gap-x-3 border-b sm:gap-x-6 border-border">
				{[{ id: "all" as const, label: "All" }, ...themes].map((t) => {
					const on = filter === t.id;
					return (
						<button
							key={t.id}
							type="button"
							aria-pressed={on}
							onClick={() => choose(t.id)}
							className={`-mb-px border-b-2 py-2.5 text-[14.5px] transition-colors sm:text-[15px] ${
								on ? "border-ink font-medium text-ink" : "border-transparent text-muted hover:text-ink"
							}`}
						>
							{t.label} <span className="hidden text-[13px] font-normal tabular-nums text-muted sm:inline">{count(t.id)}</span>
						</button>
					);
				})}
			</div>
			<p role="status" className="sr-only">
				{filter === "all" ? "" : `Showing ${count(filter)} projects`}
			</p>

			{filter === "all" && (
				<ul className="mt-8 grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
					{featured.map((p, i) => (
						<li key={p.id} className={i === 0 ? "sm:col-span-2 lg:row-span-2" : ""}>
							<Tile p={p} size={i === 0 ? "lead" : "featured"} />
						</li>
					))}
				</ul>
			)}
			<ul
				className={`grid grid-cols-2 gap-x-4 gap-y-9 sm:gap-x-6 ${
					filter === "all" ? "mt-12 md:grid-cols-4" : "mt-8 md:grid-cols-3"
				}`}
			>
				{shown.map((p) => (
					<li key={p.id}>
						<Tile p={p} size="small" />
					</li>
				))}
			</ul>
		</>
	);
}

function Tile({ p, size }: { p: GalleryItem; size: "lead" | "featured" | "small" }) {
	const lead = size === "lead";
	const inner = (
		<>
			<span
				className={`relative block overflow-hidden rounded-[6px] border border-ink/10 bg-white transition-colors group-hover:border-ink/40 ${
					lead ? "aspect-[16/10] lg:aspect-auto lg:min-h-0 lg:flex-1" : "aspect-[16/10]"
				}`}
			>
				{p.thumb ? (
					<Image
						src={p.thumb.src}
						alt=""
						fill
						priority={size !== "small"}
						className={p.thumb.contain ? "object-contain" : "object-cover"}
						style={p.thumb.position ? { objectPosition: p.thumb.position } : undefined}
						sizes={
							lead
								? "(min-width: 1024px) 630px, 100vw"
								: size === "featured"
									? "(min-width: 1024px) 305px, (min-width: 640px) 50vw, 100vw"
									: "(min-width: 768px) 305px, 50vw"
						}
					/>
				) : (
					<span aria-hidden className="absolute inset-0 flex items-center justify-center p-4 text-center text-[15px] leading-snug text-muted">
						{p.thumbText}
					</span>
				)}
			</span>
			<span className={`mt-3 block font-medium leading-snug text-ink ${lead ? "text-[20px]" : "text-[16px]"}`}>
				<span className="decoration-ink/40 underline-offset-4 group-hover:underline">{p.name}</span>
			</span>
			<span className={`mt-0.5 block leading-snug text-muted ${lead ? "text-[16px]" : "text-[14.5px]"}`}>{p.summary}</span>
			{p.noPage && <span className="mt-0.5 block text-[14.5px] leading-snug text-muted">{p.role}</span>}
		</>
	);
	const box = lead ? "flex h-full flex-col" : "block";
	if (p.noPage) return <div className={box}>{inner}</div>;
	return (
		<Link href={`/projects/${p.id}`} scroll={false} className={`group ${box}`}>
			{inner}
		</Link>
	);
}
