import type { Metadata } from "next";
import { projectById, projects } from "@/content/handsOn";
import { detailParamsForGroup } from "@/content/mdx";
import { detailMetadata, detailYear } from "@/lib/detailSeo";
import { pageMetadata, truncateForMeta } from "@/lib/seo";
import DetailStandalone from "@/components/DetailStandalone";
import ProjectStandalone from "@/components/projects/ProjectStandalone";

const GROUP = "projects" as const;

// A gallery project (handsOn.ts) renders its write-up; any other slug falls back
// to a plain MDX detail page.
export function generateStaticParams() {
	const slugs = new Set([
		...projects.filter((p) => !p.noPage).map((p) => p.id),
		...detailParamsForGroup(GROUP).map((p) => p.slug),
	]);
	return Array.from(slugs, (slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
	const p = projectById(params.slug);
	if (!p) return detailMetadata(GROUP, params.slug);
	const year = detailYear(p.dates);
	return pageMetadata({
		title: p.title,
		description: truncateForMeta(p.tagline),
		path: `/projects/${p.id}`,
		type: "article",
		...(year ? { publishedTime: new Date(`${year}-01-01`).toISOString() } : {}),
	});
}

export default function Page({ params }: { params: { slug: string } }) {
	const p = projectById(params.slug);
	return p ? <ProjectStandalone p={p} /> : <DetailStandalone group={GROUP} slug={params.slug} />;
}
