"use client";

// The reader picks a lens: "admissions" (why it matters, plain language) or
// "engineering" (how it's built). Both versions are in the server HTML; the
// lens only flips a data attribute on the page wrapper and CSS hides the other
// one. So the page reads fine without JavaScript (admissions by default) and a
// switch never re-renders content or shifts layout.
//
// `?lens=engineering` in the URL opens the engineering lens, so the page can be
// linked to an employer already switched.

import { createContext, useCallback, useContext, useEffect, useState } from "react";

export type Lens = "admissions" | "engineering";

const LensContext = createContext<{ lens: Lens; setLens: (l: Lens) => void }>({
	lens: "admissions",
	setLens: () => {},
});

export function LensProvider({ children, className }: { children: React.ReactNode; className?: string }) {
	const [lens, setLensState] = useState<Lens>("admissions");

	useEffect(() => {
		const p = new URLSearchParams(window.location.search).get("lens");
		if (p === "engineering" || p === "admissions") setLensState(p);
	}, []);

	const setLens = useCallback((l: Lens) => {
		setLensState(l);
		const url = new URL(window.location.href);
		if (l === "engineering") url.searchParams.set("lens", "engineering");
		else url.searchParams.delete("lens");
		window.history.replaceState(null, "", url.toString());
	}, []);

	return (
		<LensContext.Provider value={{ lens, setLens }}>
			<div className={className} data-lens={lens}>
				{children}
			</div>
		</LensContext.Provider>
	);
}

const LABELS: Record<Lens, string> = { admissions: "Admissions", engineering: "Engineering" };

/** The global switch in the top bar. */
export function LensToggle() {
	const { lens, setLens } = useContext(LensContext);
	return (
		<div role="radiogroup" aria-label="Reading lens" className="pd-toggle">
			{(Object.keys(LABELS) as Lens[]).map((l) => (
				<button
					key={l}
					type="button"
					role="radio"
					aria-checked={lens === l}
					onClick={() => setLens(l)}
					className="pd-toggle-btn"
				>
					{LABELS[l]}
				</button>
			))}
		</div>
	);
}

/** Tabs inside a case study. They drive the same global lens, so choosing
 *  "Under the hood" once switches every case study on the page. */
export function LensTabs({ admissionsLabel, engineeringLabel }: { admissionsLabel: string; engineeringLabel: string }) {
	const { lens, setLens } = useContext(LensContext);
	const tabs: [Lens, string][] = [
		["admissions", admissionsLabel],
		["engineering", engineeringLabel],
	];
	return (
		<div role="radiogroup" aria-label="Show" className="pd-tabs">
			{tabs.map(([l, label]) => (
				<button
					key={l}
					type="button"
					role="radio"
					aria-checked={lens === l}
					onClick={() => setLens(l)}
					className="pd-tab"
				>
					{label}
				</button>
			))}
		</div>
	);
}

/** Hero "doors": pick a lens and jump to where that reader should start. */
export function LensDoor({
	lens,
	target,
	eyebrow,
	title,
	text,
}: {
	lens: Lens;
	target: string;
	eyebrow: string;
	title: string;
	text: string;
}) {
	const { setLens } = useContext(LensContext);
	return (
		<a
			href={target}
			onClick={() => setLens(lens)}
			className="pd-door group"
		>
			<span className="pd-mono pd-eyebrow">{eyebrow}</span>
			<span className="pd-door-title">{title}</span>
			<span className="pd-door-text">{text}</span>
			<span aria-hidden className="pd-door-arrow">→</span>
		</a>
	);
}
