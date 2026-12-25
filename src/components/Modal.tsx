"use client";

import { useCallback, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import { FiX } from "react-icons/fi";
import type { ReactNode } from "react";

// Modal overlay for intercepted detail routes (spec §5.5).
// Closes via ✕, backdrop click, and Esc; navigates back so the URL restores.
// Focus moves into the dialog, stays there, and returns to the opener on close.
export default function Modal({
	children,
	label,
	wide = false,
}: {
	children: ReactNode;
	/** Accessible name; pass the item's title. */
	label?: string;
	/** For pages built around images and video. */
	wide?: boolean;
}) {
	const router = useRouter();
	const reduce = useReducedMotion();
	const overlayRef = useRef<HTMLDivElement>(null);
	const panelRef = useRef<HTMLDivElement>(null);

	const onClose = useCallback(() => router.back(), [router]);

	useEffect(() => {
		const onKey = (e: KeyboardEvent) => {
			if (e.key === "Escape") onClose();
			if (e.key !== "Tab" || !panelRef.current) return;
			const stops = panelRef.current.querySelectorAll<HTMLElement>(
				'a[href], button:not([disabled]), summary, iframe, [tabindex="0"]',
			);
			if (!stops.length) return;
			const first = stops[0];
			const last = stops[stops.length - 1];
			const at = document.activeElement;
			if (e.shiftKey && (at === first || at === panelRef.current)) {
				e.preventDefault();
				last.focus();
			} else if (!e.shiftKey && at === last) {
				e.preventDefault();
				first.focus();
			}
		};
		document.addEventListener("keydown", onKey);
		// Lock background scroll while the modal is open.
		const prev = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		return () => {
			document.removeEventListener("keydown", onKey);
			document.body.style.overflow = prev;
		};
	}, [onClose]);

	useEffect(() => {
		const opener = document.activeElement as HTMLElement | null;
		panelRef.current?.focus({ preventScroll: true });
		return () => opener?.focus?.({ preventScroll: true });
	}, []);

	const onBackdrop = (e: React.MouseEvent<HTMLDivElement>) => {
		if (e.target === overlayRef.current) onClose();
	};

	const duration = reduce ? 0 : 0.2;

	return (
		<AnimatePresence>
			<motion.div
				ref={overlayRef}
				onMouseDown={onBackdrop}
				role="dialog"
				aria-modal="true"
				aria-label={label}
				className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-ink/40 p-4 backdrop-blur-sm sm:p-8"
				initial={{ opacity: 0 }}
				animate={{ opacity: 1 }}
				exit={{ opacity: 0 }}
				transition={{ duration }}
			>
				<motion.div
					ref={panelRef}
					tabIndex={-1}
					className={`relative my-8 w-full !rounded-2xl border border-border p-6 shadow-lift sm:p-9 ${
						wide ? "max-w-[884px] bg-bg" : "max-w-2xl bg-surface"
					}`}
					initial={{ opacity: 0, y: reduce ? 0 : 12 }}
					animate={{ opacity: 1, y: 0 }}
					exit={{ opacity: 0, y: reduce ? 0 : 12 }}
					transition={{ duration }}
				>
					{/* Sticky, so it stays reachable partway down a long write-up. */}
					<div className="sticky top-0 z-10 -mr-3 -mt-3 flex h-0 justify-end sm:-mr-5 sm:-mt-5">
						<button
							onClick={onClose}
							aria-label="Close"
							className={`h-9 w-9 rounded-full p-2 text-muted transition-colors hover:bg-accent-soft hover:text-accent ${
								wide ? "bg-bg" : "bg-surface"
							}`}
						>
							<FiX className="h-5 w-5" />
						</button>
					</div>
					{children}
				</motion.div>
			</motion.div>
		</AnimatePresence>
	);
}
