"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type FadeInProps = {
	children: ReactNode;
	className?: string;
	delay?: number;
	/** vertical offset (px) the element rises from */
	y?: number;
	/** animate on scroll-into-view (default) vs immediately on mount */
	onView?: boolean;
};

// Gentle fade/slide-up (spec §2, §3 Motion).
//
// Reduced motion is handled in CSS ([data-fade] in globals.css), not here.
// This used to return a plain <div> when useReducedMotion() was true, but the
// server can't know that preference and always rendered the motion.div with
// an inline `opacity: 0`. React doesn't patch attributes during hydration, so
// the client's plain <div> kept that style and the content stayed invisible,
// for exactly the visitors who had asked for less motion. Rendering the same
// element on both sides and overriding it in CSS avoids the mismatch.
export default function FadeIn({
	children,
	className,
	delay = 0,
	y = 16,
	onView = true,
}: FadeInProps) {
	const animateProps = onView
		? { whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-80px" } }
		: { animate: { opacity: 1, y: 0 } };

	return (
		<motion.div
			data-fade=""
			className={className}
			initial={{ opacity: 0, y }}
			transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
			{...animateProps}
		>
			{children}
		</motion.div>
	);
}
