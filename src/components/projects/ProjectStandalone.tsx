import Link from "next/link";
import type { HandsOnProject } from "@/content/handsOn";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { detailYear } from "@/lib/detailSeo";
import { SITE_NAME, SITE_URL, absoluteUrl } from "@/lib/seo";
import ProjectContent from "./ProjectContent";

// A gallery project as a full page: direct visit, refresh or new tab.
export default function ProjectStandalone({ p }: { p: HandsOnProject }) {
	const url = absoluteUrl(`/projects/${p.id}`);
	const year = detailYear(p.dates);

	return (
		<>
			<JsonLd
				data={{
					"@graph": [
						{
							"@type": "CreativeWork",
							"@id": `${url}#work`,
							mainEntityOfPage: url,
							url,
							name: p.title,
							headline: p.title,
							description: p.tagline,
							inLanguage: "en-US",
							author: { "@type": "Person", name: SITE_NAME, url: SITE_URL },
							...(p.thumb ? { image: absoluteUrl(p.thumb.src) } : {}),
							...(year ? { datePublished: year } : {}),
							...(p.links.length ? { sameAs: p.links.map((l) => l.href) } : {}),
						},
						{
							"@type": "BreadcrumbList",
							itemListElement: [
								{ "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
								{ "@type": "ListItem", position: 2, name: "Projects", item: absoluteUrl("/projects") },
								{ "@type": "ListItem", position: 3, name: p.name, item: url },
							],
						},
					],
				}}
			/>
			<main id="main-content" tabIndex={-1} className="mx-auto max-w-[884px] px-5 pb-24 pt-10 font-sans sm:px-8">
				<Link href="/projects" className="text-[15px] text-muted hover:text-ink">
					← All projects
				</Link>
				<div className="mt-8">
					<ProjectContent p={p} />
				</div>
			</main>
			<Footer />
		</>
	);
}
