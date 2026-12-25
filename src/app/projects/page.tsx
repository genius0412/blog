// The projects gallery (content: src/content/handsOn.ts): three featured tiles
// and a grid filtered by theme. Each tile opens the project's own page,
// /projects/<id>, as a pop-up. /portfolio is the overview of everything else.

import type { Metadata } from "next";
import Link from "next/link";
import { handsOnIntro, projects, themes } from "@/content/handsOn";
import ProjectGallery from "@/components/projects/ProjectGallery";
import Footer from "@/components/Footer";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
	title: handsOnIntro.title,
	description:
		"Robots, a driving simulator used by thousands of FTC students, accessibility tools, and websites that Dohun Kim designed, built and programmed, with what he did on each.",
	path: "/projects",
});

export default function ProjectsPage() {
	return (
		<>
			<main id="main-content" tabIndex={-1} className="mx-auto max-w-5xl px-5 pb-24 pt-14 font-sans text-ink sm:px-8 sm:pt-20">
				<h1 className="font-sans text-[34px] font-semibold tracking-[-0.02em] sm:text-[40px]">{handsOnIntro.title}</h1>
				<p className="mt-3 max-w-[62ch] text-[17px] leading-[1.6] text-muted">{handsOnIntro.lead}</p>

				<ProjectGallery
					themes={themes}
					items={projects.map(({ id, name, summary, role, themes, featured, thumb, thumbText, noPage }) => ({
						id,
						name,
						summary,
						role,
						themes,
						featured,
						thumb,
						thumbText,
						noPage,
					}))}
				/>

				<p className="mt-20 border-t border-border pt-8 text-[15px] text-muted">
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
