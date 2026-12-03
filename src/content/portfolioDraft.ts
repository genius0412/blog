// Content for the DRAFT portfolio at /draft/portfolio.
//
// Two readers: an admissions officer (minutes, not hours; wants to know what
// he cares about, how it grew, and what it says about him) and an engineer or
// employer (wants proof he can build, scope, and ship). Every case study says
// the same facts once, then splits into two "lenses": `significance` for the
// first reader and `engineering` for the second. The page lets the reader pick.
//
// Facts must agree with data.ts, handsOn.ts and the résumé. TIA: say what it
// does, never how (patent pending). No em dashes in visible copy.

import type { Link } from "./data";

export type Img = { src: string; width: number; height: number; alt: string };

export type SkillId =
	| "proof"
	| "algorithms"
	| "systems"
	| "frontend"
	| "controls"
	| "cad"
	| "product"
	| "testing"
	| "leadership"
	| "teaching"
	| "writing";

export const skills: { id: SkillId; label: string; short: string; group: "Think" | "Build" | "Lead" }[] = [
	{ id: "proof", label: "Mathematical proof & research", short: "Proof", group: "Think" },
	{ id: "algorithms", label: "Algorithms & problem solving", short: "Algorithms", group: "Think" },
	{ id: "systems", label: "Backend & real-time systems", short: "Systems", group: "Build" },
	{ id: "frontend", label: "Web apps & interfaces", short: "Web/UI", group: "Build" },
	{ id: "controls", label: "Robot control & sensor fusion", short: "Controls", group: "Build" },
	{ id: "cad", label: "Mechanical design (CAD)", short: "CAD", group: "Build" },
	{ id: "testing", label: "Testing & reliability", short: "Testing", group: "Build" },
	{ id: "product", label: "Product sense & shipping", short: "Product", group: "Lead" },
	{ id: "leadership", label: "Leading teams", short: "Leading", group: "Lead" },
	{ id: "teaching", label: "Teaching & mentoring", short: "Teaching", group: "Lead" },
	{ id: "writing", label: "Technical writing", short: "Writing", group: "Lead" },
];

export type CaseStudy = {
	id: string;
	index: string;
	kicker: string;
	title: string;
	/** The one outcome a skimmer should leave with. */
	headline: string;
	role: string;
	dates: string;
	context: string;
	problem: string;
	did: string[];
	results: string[];
	/** Admissions lens: what this says about him and why it mattered. */
	significance: string[];
	/** Engineering lens: how it is built. */
	engineering: string[];
	engineeringNote?: string;
	skills: SkillId[];
	tools: string[];
	links: Link[];
	media:
		| { kind: "images"; items: (Img & { caption: string })[] }
		| { kind: "flow" }
		| { kind: "math" }
		| { kind: "video+image"; youtubeId: string; videoTitle: string; image: Img & { caption: string } };
	live?: "dsim";
};

export const intro = {
	name: "Dohun Kim",
	place: "Weston, Massachusetts",
	school: "Weston High School, junior",
	statement:
		"I do math research, build competition robots, and write software that thousands of people use.",
	sub:
		"Two papers in combinatorics, one published. A driving simulator thousands of FTC students practice on. A patent-pending accessibility tool I built alone. This page shows the work behind each, and what I did myself.",
	email: "genius0412.tech@gmail.com",
	github: "https://github.com/genius0412",
	resume: "/Dohun_Kim_Resume.pdf",
};

/** Proof numbers in the hero. `live` cells are filled from DSIM's stats API at
 *  render time and dropped (never faked) when it is unreachable. */
export const proof: ({ label: string; href: string } & ({ value: string } | { live: "users" | "games" }))[] = [
	{ live: "users", label: "DSIM players", href: "#dsim" },
	{ live: "games", label: "DSIM matches played", href: "#dsim" },
	{ value: "2", label: "Research papers, 1 published", href: "#research" },
	{ value: "401", label: "Points: unofficial world record", href: "#horizon" },
	{ value: "1st", label: "FTC Control Award, Michiana", href: "#decode" },
	{ value: "Patent pending", label: "TIA, my accessibility checker", href: "#tia" },
	{ value: "Gold", label: "USACO division, 900/1000", href: "#record" },
	{ value: "4.0", label: "Unweighted GPA", href: "#school" },
];

export type Thread = {
	id: string;
	title: string;
	summary: string;
	steps: { year: string; text: string; href?: string; strong?: boolean }[];
};

export const threads: Thread[] = [
	{
		id: "accessibility",
		title: "One problem, five years apart",
		summary:
			"In sixth grade I built a tool that audits web pages for accessibility. It could not see text inside images, and neither can the tools professionals use. In 2026 I came back with the skills to fix that.",
		steps: [
			{ year: "2021", text: "A11y Checker: 2nd place, Congressional App Challenge (built in sixth grade)", href: "#tia" },
			{ year: "2021", text: "Noticed the gap: text drawn into images is invisible to code-based checkers" },
			{ year: "2026", text: "Built TIA alone: checks the text inside images against WCAG", href: "#tia", strong: true },
			{ year: "2026", text: "Filed a U.S. provisional patent as inventor; public beta with an API and MCP server", strong: true },
		],
	},
	{
		id: "ftc",
		title: "From playing the game to building where everyone practices",
		summary:
			"I started as a member of a FIRST Tech Challenge team. Now I also build the tools, parts libraries and lessons other teams use, and mentor younger students.",
		steps: [
			{ year: "2024", text: "Joined FTC #22489; began mentoring an FLL team (reached state)" },
			{ year: "2025", text: "World Championship, Motivate Award 2nd; claw CAD released open-source", href: "#claw" },
			{ year: "2025", text: "Launched DSIM, an online driving simulator for FTC", href: "#dsim", strong: true },
			{ year: "2026", text: "Co-captain; wrote the code behind a 1st-place Control Award", href: "#decode" },
			{ year: "2026", text: "Horizon: 401-point unofficial world record; Zenith auto planner", href: "#horizon" },
			{ year: "Now", text: "Program-wide mentor; DSIM has thousands of players", href: "#people", strong: true },
		],
	},
	{
		id: "math",
		title: "From contest problems to open questions",
		summary:
			"Contests taught me to solve problems someone already knew the answer to. Research is the first time nobody did.",
		steps: [
			{ year: "2019", text: "USACO Silver with a perfect 1000; informatics olympiad bronze" },
			{ year: "2021", text: "Graduated #1 of 95 at Hanyang University's gifted informatics center, as the youngest" },
			{ year: "2024", text: "AMC 10A 141/150; 2nd in Massachusetts, MAML Olympiad; joined MIT PRIMES STEP" },
			{ year: "2025", text: "Two papers posted to arXiv with my research group", href: "#research", strong: true },
			{ year: "2026", text: "Chip-firing paper published in ECA; USACO Gold; multivariable calculus at Harvard Extension", strong: true },
		],
	},
];

export const caseStudies: CaseStudy[] = [
	{
		id: "dsim",
		index: "01",
		kicker: "Software · founder",
		title: "DSIM",
		headline: "An online driving simulator FTC teams use to practice before their robot exists.",
		role: "Founder & main programmer",
		dates: "2025–present",
		context: "My own project · playdsim.com",
		problem:
			"Teams have to commit to a robot design long before they get time on a real field, and drivers can't practice until the robot works.",
		did: [
			"Started it and wrote most of the code: simulation, networking, ranked backend and interface.",
			"Rebuilt three FTC games (BIOBUZZ, DECODE and Chain Reaction) from their game manuals, scoring and penalties included.",
			"Run it as a live service: solo practice, co-op, ranked 1v1 and 2v2, replays and leaderboards, on a hosting budget I manage.",
		],
		results: [
			"Teams used it to learn Chain Reaction before building for it. A few matches showed how much Catalysts matter, and some teams designed their robots around that.",
		],
		significance: [
			"Nobody asked me to build this. I saw a problem my own team had, and that every other team had too, and built the fix.",
			"Running it taught me things a class project can't: real users find bugs within minutes, servers cost money every month, and a feature only counts once people use it.",
			"It changed how some teams designed their robots, which is the result I'm proudest of.",
		],
		engineering: [
			"Deterministic simulation core: a pure state machine over per-tick inputs and a seeded PRNG. Same inputs, same match. That one constraint is what makes server authority, replays and headless tests possible.",
			"Authoritative Node WebSocket server in several regions, streaming delta-encoded snapshots at 30 Hz. Clients only draw; a modified client has nowhere to submit a fake score.",
			"Match rooms run on worker threads across cores. Matchmaking pools are keyed by build ID so clients on different sim code never share a match.",
			"Physics on real FTC hardware (wheel geometry, motor torque–speed curve, traction and mass). Every game in 2D; BIOBUZZ also in full 3D with a deterministic Rapier 3D build.",
			"Glicko-2 ranked ladder, so a player measured twice is treated differently from one measured two hundred times.",
			"More than 8,100 automated headless checks across the three games.",
		],
		skills: ["systems", "frontend", "testing", "product", "algorithms"],
		tools: ["TypeScript", "React", "Node.js", "WebSockets", "Rapier", "Three.js", "PostgreSQL", "Electron"],
		links: [
			{ label: "Play it: playdsim.com", href: "https://www.playdsim.com" },
			{ label: "Source (GitHub)", href: "https://github.com/genius0412/dsim" },
			{ label: "Full write-up", href: "/projects/dsim" },
		],
		media: {
			kind: "images",
			items: [
				{
					src: "/images/projects/dsim-biobuzz-3d.jpg",
					width: 1600,
					height: 900,
					alt: "DSIM's 3D view of the BIOBUZZ field during the autonomous period, with the score bar at the bottom.",
					caption: "BIOBUZZ in 3D, autonomous period of a solo match.",
				},
				{
					src: "/images/projects/dsim-decode-2d.jpg",
					width: 1600,
					height: 900,
					alt: "DSIM's top-down 2D view of the DECODE field with rows of purple and green balls and the alliance goals.",
					caption: "DECODE in 2D, from above.",
				},
			],
		},
		live: "dsim",
	},
	{
		id: "tia",
		index: "02",
		kicker: "Software · sole developer",
		title: "TIA: Text in Image Accessibility",
		headline: "Checks whether the text inside an image can be read, which page-based checkers can't see.",
		role: "Sole developer & inventor",
		dates: "2026",
		context: "My own project · free public beta at tia.dohunkim.xyz",
		problem:
			"Banners, screenshots, social cards and ads often carry their words as pixels. Accessibility checkers read a page's code, so low-contrast text inside an image passes unnoticed, and people with low vision can't read it.",
		did: [
			"Designed and built the checking engine, the website, and the evaluation behind it, alone.",
			"Made it usable three ways: upload on the site, call the HTTP API, or connect it to an AI assistant as an MCP server.",
			"Filed a U.S. provisional patent application on the method, as its inventor, in October 2026.",
			"Published the cases where it can be wrong, so people know which results to check by hand.",
		],
		results: ["Patent pending (U.S. provisional, 2026).", "Live as a free public beta: web app, HTTP API and MCP server."],
		significance: [
			"This is the same problem my sixth-grade project ran into. I didn't have the tools to solve it then; I kept it in mind until I did.",
			"Being honest about limits mattered more to me than looking impressive. The tool says Review when it isn't sure, and the site lists where it can fail.",
			"Filing a patent application meant describing the invention precisely enough that someone else could rebuild it from the words alone.",
		],
		engineering: [
			"Three interfaces over one engine: a web app, a documented HTTP API, and a Model Context Protocol server so AI assistants can call it.",
			"Every piece of text gets a located region, a measured contrast ratio, the WCAG threshold that applies, and a verdict: Pass, Fail or Review.",
			"Built so that uncertainty becomes Review, not a guessed Pass: a false Pass is the one mistake an accessibility checker must not make.",
		],
		engineeringNote: "How the engine works is not public: the method is patent pending.",
		skills: ["product", "systems", "frontend", "testing", "writing"],
		tools: ["TypeScript", "React", "Next.js", "HTTP API", "MCP"],
		links: [
			{ label: "Try it: tia.dohunkim.xyz", href: "https://tia.dohunkim.xyz" },
			{ label: "API docs", href: "https://tia.dohunkim.xyz/docs/api" },
			{ label: "A11y Checker demo (2021)", href: "https://youtu.be/qvqzYHCsRM8" },
		],
		media: {
			kind: "images",
			items: [
				{
					src: "/images/projects/tia-result.jpg",
					width: 1600,
					height: 1151,
					alt: "A TIA report for a pale banner: every text region outlined and numbered, with contrast ratios, the WCAG requirement and a Fail verdict.",
					caption: "2026 · TIA: every piece of text located, measured, and given a verdict.",
				},
				{
					src: "/images/projects/a11y-checker-2021.jpg",
					width: 1600,
					height: 655,
					alt: "A11y Checker auditing github.com in 2021: counts of errors, warnings and notices, and cards naming WCAG rules.",
					caption: "2021 · A11y Checker, built in sixth grade. It read code, so it couldn't see text in images.",
				},
			],
		},
	},
	{
		id: "decode",
		index: "03",
		kicker: "Robotics · co-captain",
		title: "DECODE robot",
		headline: "The localization and aiming code behind a 1st-place Control Award.",
		role: "Co-captain · CAD & programming",
		dates: "2025–2026",
		context: "FTC #22489 Galactic Narwhal Chicken Effect · DECODE season",
		problem:
			"DECODE robots launch balls into a goal. To score from anywhere, the robot has to know exactly where it is on the field and keep every shot the same as its battery drains.",
		did: [
			"Designed the drivetrain and a clutch power-take-off lift in Onshape, and published the CAD.",
			"Wrote the robot's localization, turret, shooter and lift code, and the auto-fire used in driver-controlled play.",
			"Led strategy, software and CAD as co-captain.",
		],
		results: [
			"1st place, Control Award, Michiana Premier Event 2026. The award recognizes using sensors and software to make a robot play better.",
			"Inaugural Mechatronics Synergy Award, Multinational Tech Invitational 2026.",
			"Croft Division Finalist (alliance partner), Michiana Premier Event 2026.",
		],
		significance: [
			"The Control Award is judged on how a team uses sensors and software, which was my part of the robot.",
			"The lift shows how constraints shape design: FTC allows eight motors, so instead of adding one, the lift borrows the drive motors through a clutch.",
		],
		engineering: [
			"Extended Kalman filter fusing goBILDA Pinpoint odometry with Limelight AprilTag poses. Late camera frames are matched against a ring buffer of odometry and correct the moment they were captured; process noise scales with robot speed.",
			"Turret auto-aim from the fused pose with angle-wrap handling; flywheel under PIDF velocity control with battery-voltage compensation.",
			"Auto-fire uses a separating-axis collision test of the robot's footprint against the launch-zone polygons.",
			"Clutch PTO lift: FTC caps robots at eight motors, so the lift borrows the drive motors through a servo-actuated clutch.",
		],
		skills: ["controls", "cad", "algorithms", "leadership"],
		tools: ["Java", "Onshape", "Pedro Pathing", "SolversLib", "Limelight", "goBILDA Pinpoint"],
		links: [
			{
				label: "Onshape CAD",
				href: "https://cad.onshape.com/documents/8dbb6ec5b64ba5d9556668ce/w/7242710ea56febb23e213c1a/e/cf81280e74517a36b814bdf1",
			},
			{ label: "Robot code (GitHub)", href: "https://github.com/GNCE/DECODEv2-Ditto" },
		],
		media: { kind: "flow" },
	},
	{
		id: "research",
		index: "04",
		kicker: "Research · co-author",
		title: "Two papers in combinatorics",
		headline: "Original results with my MIT PRIMES STEP research group, one paper published.",
		role: "Co-author, one of eleven students",
		dates: "2024–present",
		context: "MIT PRIMES STEP Senior Group, mentored by Dr. Tanya Khovanova",
		problem:
			"PRIMES STEP gives a small group of students open questions in mathematics. Nobody, including the mentor, knows the answer in advance.",
		did: [
			"Worked with the group on two open problems.",
			"Co-authored both papers: one passed peer review and was published, the other is in revision.",
		],
		results: [
			"“Chip-Firing on Infinite k-ary Trees”: published in Enumerative Combinatorics and Applications (2026). arXiv:2501.06675.",
			"“Mathematics of Gozinta Boxes”: under revision at Mathematics Magazine. arXiv:2508.18277.",
		],
		significance: [
			"Contest problems have an answer key. These didn't: the results are new, and one has passed a journal's peer review.",
			"Eleven students wrote these papers together, so the work was as much about checking each other's cases and writing clearly as about finding the idea.",
		],
		engineering: [
			"Gozinta Boxes is a magic trick in which boxes seem to fit inside each other. We asked how far the geometry can go: the maximum number of boxes is 3 in three or more dimensions, and 4 in two.",
			"Chip-firing: start with N chips at the root of an infinite k-ary tree (with a self-loop at the root) and let any vertex holding enough chips fire one to each neighbor. We describe the stable configurations, count the fires at each vertex and in total, and study how the root's firing sequence depends on N.",
		],
		skills: ["proof", "writing", "algorithms"],
		tools: ["Combinatorics", "Graph theory", "Discrete geometry"],
		links: [
			{ label: "ECA journal (PDF)", href: "https://ecajournal.haifa.ac.il/Volume2026/ECA2026_S2A7.pdf" },
			{ label: "arXiv: chip-firing", href: "https://arxiv.org/abs/2501.06675" },
			{ label: "arXiv: Gozinta boxes", href: "https://arxiv.org/abs/2508.18277" },
		],
		media: { kind: "math" },
	},
	{
		id: "horizon",
		index: "05",
		kicker: "Robotics · software",
		title: "Horizon & Zenith",
		headline: "A first-season team that set an unofficial world record, and the auto planner behind its routines.",
		role: "Programming, business & CAD · Zenith developer",
		dates: "2026–present",
		context: "FTC #36596 Horizon, a community team in Portland, Oregon · BIOBUZZ season",
		problem:
			"An autonomous routine is normally Java code, tested by redeploying to the robot again and again. Zenith lets a team draw the routine on the field instead.",
		did: [
			"Programming, business and CAD for a new community team.",
			"Worked on Zenith's web editor and planning core: draw a routine, check it against the field, the match period and the robot's limits, and run it through Pedro Pathing without editing Java.",
		],
		results: [
			"Unofficial BIOBUZZ world record: 401 points, allied with 12808 ReVamped Robotics.",
			"League Meet 1: ranked 1st (4–1); non-penalty OPR 155.0, then 2nd in the world.",
		],
		significance: [
			"Horizon was founded in 2026 by leads of three teams. In its first season it set an unofficial world record and ranked 1st at its first league meet.",
			"Zenith is a tool for every team, not just ours: it lets students who don't write Java plan an autonomous routine.",
		],
		engineering: [
			"Zenith's planning core and file schema are pure: no DOM, no clock, no randomness. The test suite fails on any use of them, so a plan checks the same way wherever it runs.",
			"Routines are validated against field geometry, the match period and robot limits before they ever reach hardware, then executed through Pedro Pathing.",
		],
		skills: ["frontend", "controls", "testing", "product", "leadership"],
		tools: ["TypeScript", "React", "Pedro Pathing", "Onshape"],
		links: [
			{ label: "401-point match (YouTube)", href: "https://www.youtube.com/watch?v=R7aMMV7TSXI" },
			{ label: "Zenith docs", href: "https://libraries.horizon36596.org/zenith/" },
			{ label: "FTCScout", href: "https://ftcscout.org/teams/36596" },
		],
		media: {
			kind: "video+image",
			youtubeId: "R7aMMV7TSXI",
			videoTitle: "Unofficial BIOBUZZ world record: 401 points",
			image: {
				src: "/images/projects/zenith-editor.jpg",
				width: 1600,
				height: 1000,
				alt: "Zenith's web editor: an FTC field with a drawn autonomous path, the routine's steps on the left, and a problems panel.",
				caption: "Zenith: a routine drawn on the field, with the problems it found listed below.",
			},
		},
	},
];

/** Design-process strip: one mechanism, four versions. */
export const claw = {
	id: "claw",
	title: "One claw, four versions",
	sub: "Into the Deep, 2024–2025. The outtake claw had to grab a game piece and place it reliably in a tight space. I modeled four versions in Onshape; the last one went to the World Championship.",
	link: {
		label: "Claw CAD (Onshape)",
		href: "https://cad.onshape.com/documents/2e5ebebe43c247d2291879a2/w/2564d9489293bfa6bdffefc9/e/33d929603717268545ab0c75",
	},
	versions: [
		{ v: "V1", note: "Shaped around the game piece. The tips were too long and got in the way.", verdict: "Replaced" },
		{ v: "V2", note: "A horizontal claw for a flat transfer platform. Dropped when the intake changed.", verdict: "Dropped" },
		{ v: "V3", note: "Fully 3D-printed on a custom base to save space. The servo mount wasn't stable.", verdict: "Never built" },
		{ v: "V4", note: "The open-source Loony Claw, adapted to this game, on a one-servo mount.", verdict: "Went to Worlds" },
	],
};

/** Which work exercised which skill: drives the coverage matrix. */
export const matrixColumns: { id: string; label: string; href: string; skills: SkillId[] }[] = [
	{ id: "dsim", label: "DSIM", href: "#dsim", skills: ["systems", "frontend", "testing", "product", "algorithms"] },
	{ id: "tia", label: "TIA", href: "#tia", skills: ["product", "systems", "frontend", "testing", "writing", "algorithms"] },
	{ id: "decode", label: "DECODE robot", href: "#decode", skills: ["controls", "cad", "algorithms", "leadership"] },
	{ id: "research", label: "Papers", href: "#research", skills: ["proof", "writing", "algorithms"] },
	{ id: "horizon", label: "Horizon / Zenith", href: "#horizon", skills: ["frontend", "controls", "testing", "product", "leadership"] },
	{ id: "claw", label: "Claw CAD", href: "#claw", skills: ["cad"] },
	{ id: "contests", label: "Contests", href: "#record", skills: ["algorithms", "proof"] },
	{ id: "mentoring", label: "Mentoring", href: "#people", skills: ["teaching", "leadership", "controls", "writing"] },
	{ id: "a11y", label: "A11y Checker", href: "#tia", skills: ["frontend", "product"] },
];

export const toolbox: { group: string; items: string[] }[] = [
	{ group: "Languages", items: ["TypeScript / JavaScript", "Java", "C / C++", "Python"] },
	{ group: "Web & systems", items: ["React", "Next.js", "Node.js", "WebSockets", "PostgreSQL", "Electron", "Three.js", "Rapier physics"] },
	{ group: "Robotics", items: ["Onshape CAD", "Pedro Pathing", "SolversLib", "Kalman filtering", "PIDF control", "Limelight vision"] },
	{ group: "Spoken", items: ["English (fluent)", "Korean (fluent)", "Spanish (intermediate)"] },
];

export type RecordRow = { year: string; title: string; result: string };

export const record: { group: string; rows: RecordRow[] }[] = [
	{
		group: "Robotics",
		rows: [
			{ year: "2026", title: "Michiana Premier Event", result: "Control Award, 1st · Croft Division Finalist" },
			{ year: "2026", title: "Multinational Tech Invitational", result: "Inaugural Mechatronics Synergy Award" },
			{ year: "2026", title: "BIOBUZZ, with 12808", result: "401 pts, unofficial world record" },
			{ year: "2026", title: "Silicon Forest League Meet 1", result: "Ranked 1st · OPR 2nd in world" },
			{ year: "2025", title: "FIRST World Championship", result: "Motivate Award, 2nd (Jemison)" },
			{ year: "2025", title: "Maryland Tech Invitational", result: "Hardware Mastery Hon. Mention · Top 16" },
		],
	},
	{
		group: "Math & physics",
		rows: [
			{ year: "2026", title: "F=ma", result: "15/25" },
			{ year: "2025", title: "AIME II", result: "9/15" },
			{ year: "2024", title: "AMC 10A", result: "141/150" },
			{ year: "2024", title: "MAML Olympiad Level 1", result: "2nd in Massachusetts" },
			{ year: "2023", title: "AMC 12B / 10A", result: "Both AIME qualifying" },
			{ year: "2022", title: "IMLEM", result: "#1 individual, perfect in all 5 meets" },
		],
	},
	{
		group: "Programming",
		rows: [
			{ year: "2026", title: "USACO", result: "Gold, 900/1000" },
			{ year: "Now", title: "Codeforces", result: "Expert, max 1737" },
			{ year: "2024", title: "USACO.guide Informatics Tournament", result: "8th, solo" },
			{ year: "2023", title: "MIT Informatics Tournament", result: "2nd, Beginner (team)" },
			{ year: "2021", title: "Korean Olympiad in Informatics", result: "Silver, national" },
			{ year: "2021", title: "Congressional App Challenge", result: "2nd place" },
			{ year: "2019", title: "USACO Silver", result: "Perfect 1000" },
		],
	},
];

export const people: { title: string; role: string; dates: string; text: string; metric?: string; link?: Link }[] = [
	{
		title: "Weston Robotics",
		role: "Planning Council & program-wide mentor",
		dates: "2026–",
		text: "I teach the program's FTC teams the control topics I use on my own robots: motor control, PID tuning, battery voltage compensation and path following.",
	},
	{
		title: "FIRST LEGO League",
		role: "Volunteer mentor",
		dates: "2024–2026",
		text: "Mentored two middle school teams, Butterfly Effect and Lego Impossible.",
		metric: "2 of 2 teams reached state",
	},
	{
		title: "FTC #22489",
		role: "Co-captain",
		dates: "2025–2026",
		text: "Led strategy, software and CAD for a team that reached the World Championship the season before.",
	},
	{
		title: "Empower Initiative",
		role: "Officer (Website Coordinator) & tutor",
		dates: "2024–",
		text: "A student-run nonprofit offering free tutoring to elementary and middle school students. I build and run its website and tutor.",
		link: { label: "empowerinit.org", href: "https://empowerinit.org" },
	},
	{
		title: "Open-source FTC tools",
		role: "ConfigLib admin · SolversLib docs · FTCDesign",
		dates: "Ongoing",
		text: "A shared library of Onshape parts, the documentation for a robot programming library, and a design-resource hub, all used by other teams.",
		link: { label: "docs.seattlesolvers.com", href: "https://docs.seattlesolvers.com" },
	},
	{
		title: "Weston Math Team",
		role: "Assistant captain",
		dates: "2026–",
		text: "Assistant captain of the Weston High School math team.",
	},
];

export const offKeyboard: { title: string; text: string }[] = [
	{
		title: "Singing",
		text: "Weston Town Criers a cappella (soloist on “500 Miles”), Concert Choir and Jazz Choir. Selected for MMEA Senior Districts as a bass in 2024, 2025 and 2026, with an All-State recommendation in 2026.",
	},
	{ title: "Tennis", text: "Weston High School tennis team." },
	{ title: "Languages", text: "Fluent in English and Korean; intermediate Spanish." },
];

export const school = {
	main: {
		name: "Weston High School",
		detail: "2024–present · GPA 4.0 unweighted",
		courses: [
			{ name: "AP Physics C: Mechanics & E&M", score: "5" },
			{ name: "AP Calculus BC", score: "5" },
			{ name: "AP Computer Science A", score: "5" },
			{ name: "AP Statistics", score: "5" },
			{ name: "AP World History", score: "5" },
		],
	},
	other: [
		{ name: "Harvard Extension School", detail: "Multivariable Calculus · Fall 2026" },
		{
			name: "Hanyang University, Gifted & Talented Center for Informatics",
			detail: "2020–2021 · Graduated #1 of 95 as the youngest; the one student chosen for a 1-on-1 AI course with Prof. Ki Hyuk Sung",
		},
	],
};
