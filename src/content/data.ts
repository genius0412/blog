// Single source of truth for site content (spec §6).
// Pages render from this module; nothing is hardcoded in JSX.
// Long-form prose for "deep" items lives in MDX files under src/content/<group>/<id>.mdx
// and is linked by `id` — an item is "deep" iff such a file exists (see ./mdx.ts).

export type Link = { label: string; href: string };

export type Category =
	| "research"
	| "robotics"
	| "math"
	| "cp"
	| "software"
	| "music"
	| "athletics"
	| "education";

export type PortfolioItem = {
	id: string;
	title: string;
	org?: string;
	role?: string;
	start?: string; // "2024"
	end?: string; // "present"
	description?: string; // 1–2 sentence card summary
	links?: Link[];
	tags?: string[];
	badge?: string | string[]; // emphasized stat chip(s) surfaced on the card (e.g. GPA, a rank)
	category: Category;
	featured?: boolean; // surfaced on the home page
	// No detailSlug flag: an item is "deep" iff an MDX file with this id exists.
};

export type Profile = {
	name: string;
	tagline: string;
	positioning: string;
	location: string;
	email: string;
	github: string; // username
	linkedin: string; // linkedin.com/in/<handle>
	intro: string;
	skills: { group: string; items: string[] }[];
	stats: { label: string; value: string }[];
};

export const profile: Profile = {
	name: "Dohun Kim",
	tagline: "Math research, FTC robotics, and competitive programming.",
	positioning: "Junior at Weston High School, just outside Boston.",
	location: "Weston, MA",
	email: "genius0412.tech@gmail.com",
	github: "genius0412",
	linkedin: "traverse",
	intro:
		"I'm a junior at Weston High School. I do math research at MIT PRIMES STEP, which has produced two papers so far, one published in Enumerative Combinatorics and Applications. I co-captained FTC team #22489, which made it to the World Championship, and now build robots with Horizon (#36596). I also compete in math and programming contests, sing with the Town Criers, and play on the school tennis team.",
	skills: [
		{ group: "Programming", items: ["C/C++", "JavaScript/TypeScript", "Python", "Java"] },
		{ group: "Languages", items: ["English (Fluent)", "Korean (Fluent)", "Spanish (Intermediate)"] },
		{ group: "Frameworks & Tools", items: ["React", "Next.js", "Onshape (CAD)"] },
	],
	// Ordered by weight, strongest first — the social card renders these in order,
	// so reordering this array reorders the card. Six divides evenly at every
	// breakpoint of the home StatStrip (2 / 3 / 6).
	stats: [
		{ value: "2", label: "Research papers" },
		{ value: "2nd", label: "FTC Worlds (Motivate)" },
		{ value: "Gold", label: "USACO 2026" },
		{ value: "141/150", label: "AMC 10A 2024" },
		{ value: "1737", label: "Codeforces max rating" },
		{ value: "4.0", label: "GPA (unweighted)" },
	],
};

// Home "featured highlights" — curated, given visual weight (spec §5.1.5).
export const featuredHighlightIds = ["dsim", "gozinta-boxes", "ftc-worlds"];

// Section order + labels for the home previews and portfolio (spec §5.2).
export const categoryMeta: { id: Category; label: string; tagline: string }[] = [
	{ id: "research", label: "Research & Academic", tagline: "Published math research through MIT PRIMES STEP." },
	{ id: "robotics", label: "Robotics", tagline: "FTC co-captain, CAD lead, and program mentor." },
	{ id: "math", label: "Mathematics", tagline: "AMC/AIME, olympiads, and team competitions." },
	{ id: "cp", label: "Competitive Programming", tagline: "USACO Gold, Codeforces, and informatics olympiads." },
	{ id: "software", label: "Software", tagline: "Web tools, open-source contributions, and apps." },
	{ id: "music", label: "Music", tagline: "A cappella soloist and choir singer." },
	{ id: "athletics", label: "Athletics", tagline: "High school tennis." },
	{ id: "education", label: "Education", tagline: "Coursework and academic background." },
];

export const items: PortfolioItem[] = [
	// ── Research & Academic ──────────────────────────────────────────────
	{
		id: "primes-step",
		title: "MIT PRIMES STEP: Senior Group",
		org: "MIT PRIMES",
		role: "Math researcher",
		start: "2024",
		end: "present",
		category: "research",
		featured: true,
		description:
			"Mentored math research in the Senior Group. Two papers so far: one published in Enumerative Combinatorics and Applications, one under revision at Mathematics Magazine.",
	},
	{
		id: "gozinta-boxes",
		title: "Mathematics of Gozinta Boxes",
		role: "Co-author",
		start: "2025",
		end: "2025",
		category: "research",
		featured: true,
		description: "Combinatorics research posted to arXiv; under revision at Mathematics Magazine.",
		links: [{ label: "arXiv", href: "https://arxiv.org/abs/2508.18277" }],
	},
	{
		id: "chip-firing",
		title: "Chip-Firing on Infinite k-ary Trees",
		role: "Co-author",
		start: "2025",
		end: "2026",
		category: "research",
		featured: true,
		description: "Published research on chip-firing dynamics, in Enumerative Combinatorics and Applications (ECA).",
		links: [
			{ label: "ECA journal", href: "https://ecajournal.haifa.ac.il/Volume2026/ECA2026_S2A7.pdf" },
			{ label: "arXiv", href: "https://arxiv.org/abs/2501.06675" },
		],
	},

	// ── Robotics ─────────────────────────────────────────────────────────
	{
		id: "ftc-horizon",
		title: "FTC #36596: Horizon (Portland, OR)",
		role: "Programming, Business & CAD",
		start: "2026",
		end: "present",
		category: "robotics",
		featured: true,
		badge: ["Unofficial world record: 401 pts", "1st, League Meet 1"],
		description:
			"A community nonprofit FTC team founded in 2026 by leads of three teams. With 12808 ReVamped Robotics we set an unofficial BIOBUZZ world record of 401 points, and at our first league meet we ranked 1st with the world's 2nd-highest non-penalty OPR at the time.",
		links: [
			{ label: "horizon36596.org", href: "https://horizon36596.org" },
			{ label: "World record (YouTube)", href: "https://www.youtube.com/watch?v=R7aMMV7TSXI" },
			{ label: "FTCScout", href: "https://ftcscout.org/teams/36596" },
		],
	},
	{
		id: "ftc-leadership",
		title: "FTC #22489: Galactic Narwhal Chicken Effect (Diamond, Weston)",
		role: "Co-Captain (2025–2026); team member (2024–2025)",
		start: "2024",
		end: "2026",
		category: "robotics",
		description:
			"Co-captain of a FIRST Tech Challenge team, leading design and strategy. We reached the World Championship.",
	},
	{
		id: "ftc-worlds",
		title: "FTC World Championship: Motivate Award, 2nd",
		org: "FIRST (Jemison Division)",
		start: "2025",
		end: "2025",
		category: "robotics",
		featured: true,
		description:
			"Earned 2nd place for the Motivate Award at the FIRST Tech Challenge World Championship.",
	},
	{
		id: "mti-2026",
		title: "Multinational Tech Invitational 2026: Mechatronics Synergy Award Winner",
		start: "2026",
		end: "2026",
		category: "robotics",
		featured: true,
		role: "Invited",
		badge: "Inaugural Mechatronics Synergy Award",
		description:
			"Won the inaugural Mechatronics Synergy Award at the 2026 Multinational Tech Invitational.",
	},
	{
		id: "mti",
		title: "Maryland Tech Invitational: Hardware Mastery Honorable Mention",
		start: "2025",
		end: "2025",
		category: "robotics",
		role: "Invited; reached playoffs (top 16)",
	},
	{
		id: "michiana",
		title: "Michiana Premier Event 2026: Croft Division Finalist & Control Award (1st)",
		start: "2026",
		end: "2026",
		category: "robotics",
		featured: true,
		badge: ["1st Place — Control Award", "Croft Division Finalist"],
		description:
			"Reached the Croft Division finals as an alliance partner and took 1st place for the Control Award.",
	},
	{
		id: "weston-robotics-council",
		title: "Weston Robotics: Planning Council & Program-Wide Mentor",
		start: "2026",
		end: "present",
		category: "robotics",
		role: "Planning Council & Program-Wide Mentor",
		description:
			"I mentor the program's FTC teams on motor control, PID tuning, battery voltage compensation, and path following.",
	},
	{
		id: "fll-mentor",
		title: "Volunteer FLL Mentor: \"Butterfly Effect\" & \"Lego Impossible\"",
		start: "2024",
		end: "2026",
		category: "robotics",
		role: "Volunteer mentor",
		description: "Both teams advanced to the state championship (Butterfly Effect 2024, Lego Impossible 2025).",
	},
	{
		id: "into-the-deep",
		title: "Into the Deep: Open-Source Claw CAD",
		role: "Claw CAD / mechanical design",
		start: "2024",
		end: "2025",
		category: "robotics",
		description:
			"Open-source claw mechanism CAD for the 2024–2025 Into the Deep season, modeled in Onshape and released publicly.",
		links: [
			{
				label: "Claw CAD (Onshape)",
				href: "https://cad.onshape.com/documents/2e5ebebe43c247d2291879a2/w/2564d9489293bfa6bdffefc9/e/33d929603717268545ab0c75",
			},
		],
	},
	{
		id: "decode-pto",
		title: "DECODE: Clutch PTO Lift & Drivetrain",
		role: "Drivetrain + clutch power-take-off (PTO) lift",
		start: "2025",
		end: "2026",
		category: "robotics",
		description:
			"Designed the drivetrain and a clutch power-take-off (PTO) lift system for the 2025–2026 DECODE season.",
		links: [
			{
				label: "Onshape CAD",
				href: "https://cad.onshape.com/documents/8dbb6ec5b64ba5d9556668ce/w/7242710ea56febb23e213c1a/e/cf81280e74517a36b814bdf1",
			},
		],
	},

	// ── Mathematics ──────────────────────────────────────────────────────
	{
		id: "weston-math-team",
		title: "Weston Math Team: Assistant Captain",
		start: "2026",
		end: "present",
		category: "math",
	},
	{
		id: "fma-2026",
		title: "F=ma 2026: 15/25",
		start: "2026",
		end: "2026",
		category: "math",
	},
	{
		id: "amc10a-2024",
		title: "AMC 10A 2024: 141/150",
		start: "2024",
		end: "2024",
		category: "math",
		featured: true,
	},
	{
		id: "aime-2025",
		title: "AIME II 2025: 9/15",
		start: "2025",
		end: "2025",
		category: "math",
	},
	{
		id: "maml",
		title: "MAML Olympiad Level 1: 2nd in Massachusetts (24/25)",
		start: "2024",
		end: "2024",
		category: "math",
	},
	{
		id: "imlem",
		title: "IMLEM (Weston MS): #1 individual, perfect scores across all 5 meets",
		start: "2022",
		end: "2023",
		category: "math",
	},
	{
		id: "amc-2023",
		title: "AMC 12B / 10A 2023: 102/150 & 117.5/150 (both advanced to AIME)",
		start: "2023",
		end: "2023",
		category: "math",
	},

	// ── Competitive Programming ──────────────────────────────────────────
	{
		id: "usaco-gold",
		title: "USACO 2026: advanced to Gold (900/1000)",
		start: "2026",
		end: "2026",
		category: "cp",
		featured: true,
	},
	{
		id: "codeforces",
		title: "Codeforces: Expert, max rating 1737",
		role: "genius0412",
		start: "2024",
		end: "present",
		category: "cp",
		description: "Active competitive programmer; Expert rank, with a max rating of 1737.",
		links: [{ label: "Profile", href: "https://codeforces.com/profile/genius0412" }],
	},
	{
		id: "mitit",
		title: "MITIT Winter 2023: 2nd, Beginner Division (team)",
		start: "2023",
		end: "2023",
		category: "cp",
	},
	{
		id: "usaco-guide-tournament",
		title: "USACO.guide Informatics Tournament 2024: 8th, solo",
		start: "2024",
		end: "2024",
		category: "cp",
	},
	{
		id: "koi",
		title: "Korean Olympiad in Informatics: Silver (National 2021; Regional 2021 & 2022)",
		start: "2021",
		end: "2022",
		category: "cp",
	},
	{
		id: "early-cp",
		title: "National Software Thinking Olympiad: Bronze (2019); USACO Silver, perfect 1000 (2019)",
		start: "2019",
		end: "2019",
		category: "cp",
	},

	// ── Software ─────────────────────────────────────────────────────────
	{
		id: "dsim",
		// Matches the product's own name on playdsim.com. Not "2D": BIOBUZZ also
		// runs in 3D (physics and view). An older title said "Real-Time 2-Player",
		// which undersold it — solo, duo, 1v1 and 2v2 all ship.
		title: "DSIM: Online FTC Driving Simulator",
		org: "DSIM",
		role: "Founder & Main Programmer",
		start: "2025",
		end: "present",
		category: "software",
		featured: true,
		// No static `badge`: the player and match counts are fetched live from
		// DSIM's /api/stats at render time (see src/content/badges.ts).
		description:
			"A browser-based driving simulator for the FIRST Tech Challenge games BIOBUZZ, DECODE and Chain Reaction, in 2D, and in 3D for BIOBUZZ. Teams practice solo or face off online, 1v1 and 2v2, on a ranked ladder. I founded it and write most of the code.",
		links: [
			{ label: "playdsim.com", href: "https://www.playdsim.com" },
			{ label: "GitHub", href: "https://github.com/genius0412/dsim" },
		],
	},
	{
		id: "empower",
		title: "Empower Initiative",
		role: "Officer (Website Coordinator) & Tutor",
		start: "2024",
		end: "present",
		category: "software",
		description: "I'm an officer of Empower Initiative, a student-run tutoring nonprofit: as Website Coordinator I build and maintain its website, and I tutor with the program.",
		links: [
			{ label: "empowerinit.org", href: "https://empowerinit.org" },
			{ label: "GitHub", href: "https://github.com/genius0412/empower" },
		],
	},
	{
		id: "ftcdesign",
		title: "FTCDesign",
		role: "Major Contributor",
		category: "software",
		description: "One of the main contributors to FTCDesign, a design-resource hub for FTC teams.",
		links: [{ label: "ftcdesign.org", href: "https://www.ftcdesign.org" }],
	},
	{
		id: "configlib",
		title: "ConfigLib",
		role: "Admin & Major Contributor",
		category: "software",
		// No link: the old site (configlib.framer.website) is gone.
		description: "Admin of, and a major contributor to, ConfigLib, an open-source library of Onshape parts for FTC teams.",
	},
	{
		id: "solverslib",
		title: "SolversLib",
		role: "Docs Contributor",
		category: "software",
		description: "I write and maintain the docs for SolversLib, an FTC robotics programming library.",
		links: [{ label: "docs.seattlesolvers.com", href: "https://docs.seattlesolvers.com" }],
	},
	{
		id: "tia",
		// What TIA does, never how: the method is patent pending and stays
		// undisclosed (no libraries, no technique) until it is meant to be public.
		title: "TIA: Text-in-Image Accessibility Checker",
		role: "Sole Developer",
		start: "2026",
		end: "present",
		category: "software",
		badge: "Patent pending",
		description:
			"Checks whether text inside images (banners, screenshots, social cards, ads) meets WCAG contrast, giving Pass, Fail or Review for each piece of text. A free public beta with an HTTP API and an MCP server.",
		links: [{ label: "tia.dohunkim.xyz", href: "https://tia.dohunkim.xyz" }],
	},
	{
		id: "a11y-checker",
		title: "A11y Checker: Congressional App Challenge, 2nd place",
		start: "2021",
		end: "2021",
		category: "software",
		description:
			"An accessibility checker that placed 2nd in the Congressional App Challenge (Office of Rep. Katherine Clark).",
		links: [{ label: "Demo (YouTube)", href: "https://youtu.be/qvqzYHCsRM8" }],
	},
	{
		id: "voya",
		title: "Voya",
		category: "software",
		description: "A Choose-Your-Own-Adventure study game for students, built with Next.js and Tailwind CSS. Created as a final project for AP Physics C.",
		links: [{ label: "voya.dohunkim.xyz", href: "https://voya.dohunkim.xyz" }],
	},

	// ── Music ────────────────────────────────────────────────────────────
	{
		id: "town-criers",
		title: "Weston Town Criers (a cappella): soloist on \"500 Miles\"",
		role: "Soloist",
		start: "2025",
		end: "2026",
		category: "music",
		description: "Member of the Town Criers a cappella group; soloist on \"500 Miles.\"",
	},
	{
		id: "choirs",
		title: "Concert Choir & Jazz Choir: Weston High School",
		category: "music",
	},
	{
		id: "mmea",
		title: "MMEA Districts: Junior 7th (tenor) & 8th (bass); Senior 9th, 10th & 11th (bass); All-State recommendation",
		category: "music",
	},

	// ── Athletics ────────────────────────────────────────────────────────
	{
		id: "tennis",
		title: "Weston High School Tennis",
		category: "athletics",
	},

	// ── Education ────────────────────────────────────────────────────────
	{
		id: "weston-hs",
		title: "Weston High School",
		start: "2024",
		end: "present",
		category: "education",
		badge: "GPA 4.0 (unweighted)",
		description: "AP coursework & exam results:",
		tags: [
			"AP Physics C: Mechanics & E&M — A, 5",
			"AP Calculus BC — 5",
			"AP Computer Science A — 5",
			"AP Statistics — A, 5",
			"AP World History — A, 5",
		],
	},
	{
		id: "hanyang",
		title: "Hanyang University: Gifted & Talented Center for Informatics, Seoul",
		role: "Advanced Course in Informatics",
		start: "2020",
		end: "2021",
		category: "education",
		badge: ["Graduated #1 of 95", "1-on-1 AI course"],
		description: "Youngest in the cohort, selected to study under Prof. Ki Hyuk Sung.",
	},
];

// ── Derived helpers ────────────────────────────────────────────────────

export function itemById(id: string): PortfolioItem | undefined {
	return items.find((i) => i.id === id);
}

export function itemsByCategory(category: Category): PortfolioItem[] {
	return items.filter((i) => i.category === category).sort(byNewest);
}

// Newest-first: use the largest 4-digit year found in end/start. "present" wins.
function yearOf(item: PortfolioItem): number {
	const fields = [item.end, item.start];
	let best = -1;
	for (const f of fields) {
		if (!f) continue;
		if (/present/i.test(f)) return 9999;
		const m = f.match(/(\d{4})/);
		if (m) best = Math.max(best, parseInt(m[1], 10));
	}
	return best;
}

export function byNewest(a: PortfolioItem, b: PortfolioItem): number {
	return yearOf(b) - yearOf(a);
}
