import fs from "fs";
import path from "path";
import crypto from "crypto";
import type { Metadata } from "next";
import { FiDownload } from "react-icons/fi";
import Footer from "@/components/Footer";
import { pageMetadata } from "@/lib/seo";
import resumeMeta from "@/content/resumeMeta.json";

export const metadata: Metadata = pageMetadata({
	title: "Résumé",
	description:
		"Dohun Kim's résumé: math research, FTC robotics, competitive programming, and software projects. Readable in-page or downloadable as a PDF.",
	path: "/resume",
});

/**
 * The served filename is what visitors end up saving. Vercel sends static files
 * with `Content-Disposition: inline; filename="<name>"`, which outranks the
 * link's `download` attribute and also names saves from the embedded viewer —
 * so the file itself has to carry the name. /resume.pdf redirects here
 * (next.config.mjs).
 */
const RESUME_FILE = "Dohun_Kim_Resume.pdf";

/**
 * A short hash of the PDF's contents, appended to its URL.
 *
 * The PDF lives at a fixed path, so replacing the file leaves browsers, the
 * embedded PDF viewer, and Vercel's CDN serving whatever they cached the first
 * time — a new résumé silently doesn't appear. Keying the URL to the bytes
 * means the URL changes exactly when the file does, and never otherwise.
 *
 * Read at build time (this page is statically prerendered).
 */
function resumeVersion(): string {
	try {
		const buf = fs.readFileSync(path.join(process.cwd(), "public", RESUME_FILE));
		return crypto.createHash("sha1").update(buf).digest("hex").slice(0, 8);
	} catch {
		return "";
	}
}

// Plain, document-first résumé page (spec §7). Displays the uploaded
// public/Dohun_Kim_Resume.pdf with a prominent Download button. No generation
// step here: to update, edit resume/resume.tex and run `yarn resume`.
export default function ResumePage() {
	const v = resumeVersion();
	const pdfUrl = v ? `/${RESUME_FILE}?v=${v}` : `/${RESUME_FILE}`;

	return (
		<>
			<main id="main-content" tabIndex={-1} className="mx-auto max-w-4xl px-5 pb-16 pt-12 sm:px-8">
				<div className="flex flex-wrap items-center justify-between gap-4">
					<h1 className="font-serif text-4xl font-semibold text-ink">Résumé</h1>
					<a
						href={pdfUrl}
						download={RESUME_FILE}
						className="inline-flex items-center gap-1.5 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-white shadow-soft transition-colors hover:bg-accent/90"
					>
						<FiDownload className="h-4 w-4" />
						Download PDF
					</a>
				</div>

				<div className="mt-6 overflow-hidden rounded-2xl border border-border bg-surface shadow-soft">
					<iframe src={pdfUrl} title="Dohun Kim: Résumé" className="h-[80vh] w-full" />
				</div>
				<p className="mt-3 text-sm text-muted">
					Last updated:{" "}
					<code className="rounded bg-accent-soft px-1 py-0.5 text-accent">{resumeMeta.updated}</code>
				</p>
			</main>
			<Footer />
		</>
	);
}
