// The projects gallery at /projects and the page each project opens
// (/projects/<id>, shown as a pop-up from the gallery).
//
// Read by admissions and program reviewers and by employers with a few minutes:
// the gallery shows the range, each page shows the work (screenshots, CAD,
// video, diagrams), says plainly what I did myself on team projects, and keeps
// the technical depth one click down. Every claim should be checkable from a
// public link on the same page, and must agree with data.ts and the résumé.
//
// Adding a project is a data edit: add it to `projects`, give it at least one
// theme, and a `thumb` if there's a picture of it.
//
// TIA: say what it does, never how. The method is patent pending and stays
// undisclosed (no libraries, models or technique) until it is meant to be.

import type { Link } from "./data";

export type ProjectImage = {
	src: string;
	width: number;
	height: number;
	alt: string;
	/** For photos someone else took: who, where, and under what license. */
	credit?: { by: string; href: string; license: Link };
};

export type ProjectMedia =
	/** `narrow` keeps a tall screenshot from filling the page. */
	| ({ kind: "image"; caption: string; narrow?: boolean } & ProjectImage)
	| { kind: "youtube"; id: string; title: string; caption: string }
	/** Several images side by side, each with a short label (e.g. design iterations). */
	| { kind: "gallery"; caption?: string; items: (ProjectImage & { label: string; note: string })[] }
	/** A numbered left-to-right pipeline, for things a photo can't show. */
	| { kind: "flow"; title: string; caption?: string; steps: { label: string; detail: string }[] };

/** Gallery filters, in display order. */
export const themes = [
	{ id: "robotics", label: "Robotics" },
	{ id: "accessibility", label: "Accessibility" },
	{ id: "automation", label: "Automation" },
	{ id: "web", label: "Web" },
] as const;
export type ThemeId = (typeof themes)[number]["id"];

export type HandsOnProject = {
	/** Also the page's slug: /projects/<id>. */
	id: string;
	themes: ThemeId[];
	/** Shown large at the top of the gallery (three of these). */
	featured?: boolean;
	/** Gallery picture, cropped to 16:10. Required: every project gets a real one. */
	thumb: { src: string; position?: string; contain?: boolean };
	title: string;
	/** Short name for the gallery. */
	name: string;
	/** What it is, in a few words, for the gallery. */
	summary: string;
	/** One plain-language sentence: what this is, for someone outside FTC. */
	tagline: string;
	/** Team or organization, and the season or setting. */
	context: string;
	dates: string;
	/** My role, in a few words. */
	role: string;
	/** Shown first, full width. */
	cover?: ProjectMedia;
	/** Why it exists: the problem it answers. */
	why?: string;
	/** What I personally did. */
	did: string[];
	/** Outcomes: awards, records, usage. */
	results?: string[];
	/** Shown after the summary. */
	media?: ProjectMedia[];
	/** Technical depth, collapsed by default. */
	howItWorks?: string[];
	/** Shown in place of howItWorks when the details can't be public. */
	howItWorksNote?: string;
	/** A note tying this project to another one. */
	thread?: { text: string; id: string; label: string };
	tools: string[];
	links: Link[];
	/** Show DSIM's live player and match counts (fetched at render time). */
	liveStats?: "dsim";
};

export const handsOnIntro = {
	title: "Projects",
	lead: "Things I've designed, built and programmed. Open one to see the work and what I did on it.",
};

/** A photo from FIRST Chesapeake's MTI 2026 album. The license asks for credit and
 *  allows no edits or commercial use, so show these whole on the page. */
const mtiPhoto = (by: string, id: string): ProjectImage["credit"] => ({
	by,
	href: `https://www.flickr.com/photos/148286501@N05/${id}/`,
	license: { label: "CC BY-NC-ND 4.0", href: "https://creativecommons.org/licenses/by-nc-nd/4.0/" },
});

/** Gallery order: featured first, then the rest, with older work last. */
export const projects: HandsOnProject[] = [
	{
		id: "dsim",
		themes: ["robotics", "web"],
		featured: true,
		thumb: { src: "/images/projects/dsim-biobuzz-3d.jpg" },
		name: "DSIM",
		summary: "Online driving simulator for FTC, with ranked play",
		title: "DSIM: an online FTC driving simulator",
		tagline:
			"Drive the current FTC game in a web browser, alone or in ranked matches against other players, with no robot and no field.",
		context: "My own project · free to play at playdsim.com",
		dates: "2025–present",
		role: "Founder & main programmer",
		cover: {
			kind: "gallery",
			items: [
				{
					src: "/images/projects/dsim-biobuzz-3d.jpg",
					width: 1600,
					height: 900,
					label: "BIOBUZZ in 3D",
					note: "Autonomous period of a solo practice match, in DSIM's 3D mode.",
					alt: "DSIM's 3D view of the BIOBUZZ field during the autonomous period: the robot near the right wall, scoring structures and game pieces around the field, and the red and blue score bar at the bottom.",
				},
				{
					src: "/images/projects/dsim-decode-2d.jpg",
					width: 1600,
					height: 900,
					label: "DECODE in 2D",
					note: "The same kind of match in DECODE, from above, with the scoring counters below.",
					alt: "DSIM's top-down 2D view of the DECODE field: the robot in the top-right corner, rows of purple and green balls, the alliance goals, and the score bar showing 9 points for blue.",
				},
			],
		},
		why:
			"Teams have to commit to a robot design long before they get much time on a real field, and drivers can't practice until the robot works. DSIM lets anyone play the season's game in a browser, so both can start early.",
		did: [
			"Started it and wrote most of the code: the simulation, the networking, the ranked backend and the interface.",
			"Rebuilt three games (BIOBUZZ, DECODE and Chain Reaction) from their game manuals, scoring and penalties included.",
			"Run it as a live service with solo practice, co-op, ranked 1v1 and 2v2, replays and leaderboards.",
		],
		results: [
			"Teams used it to learn Chain Reaction before building for it. A few matches showed how much Catalysts matter, and some teams designed their robots around that.",
		],
		howItWorks: [
			"A deterministic simulation core: a pure state machine driven by per-tick inputs and a seeded random generator. The same inputs always produce the same match, which is what makes server authority, replays and headless testing possible.",
			"Physics modeled on real FTC hardware (goBILDA wheel geometry, a motor torque–speed curve, per-drivetrain traction and mass). Every game runs in 2D; BIOBUZZ also runs in full 3D.",
			"An authoritative Node WebSocket server, deployed in several regions, that streams delta-encoded snapshots at 30 Hz. Clients only draw what the server decides, so a modified client has no way to submit a fake result.",
			"A Glicko-2 ranked ladder, which tracks how certain each rating is, so new players settle quickly without distorting everyone else's.",
			"More than 8,100 automated headless checks across all three games.",
		],
		tools: ["TypeScript", "React", "Rapier physics", "Three.js", "Node.js", "WebSockets", "PostgreSQL"],
		links: [
			{ label: "Play it: playdsim.com", href: "https://www.playdsim.com" },
			{ label: "GitHub", href: "https://github.com/genius0412/dsim" },
		],
		liveStats: "dsim",
	},
	{
		id: "tia",
		themes: ["accessibility", "web"],
		featured: true,
		thumb: { src: "/images/projects/tia-home.jpg" },
		name: "TIA",
		summary: "Checks the contrast of text inside images",
		title: "TIA: checking the text inside images",
		tagline:
			"Accessibility checkers read a page's code, so text that is part of an image goes unchecked. TIA checks it.",
		context: "My own project · free public beta at tia.dohunkim.xyz",
		dates: "2026",
		role: "Sole developer",
		cover: {
			kind: "image",
			src: "/images/projects/tia-home.jpg",
			width: 1600,
			height: 833,
			alt: "TIA's home page. The heading asks 'Is the text in your image readable?' Beside it, an example banner has three numbered text regions, and a results card rates them: 'Summer Sale' 14.5 to 1, Pass; 'Up to 40% off' 3.5 to 1, Review; 'Ends Sunday. Terms apply.' 1.7 to 1, Fail.",
			caption: "TIA's home page, with an example: one banner, three pieces of text, three verdicts.",
		},
		why:
			"Banners, screenshots, social cards and ads often carry their text as pixels. Automated accessibility checkers read a page's code, so they never see that text, and low-contrast words in an image pass unnoticed.",
		did: [
			"Designed and built it alone: the checking engine, the website, and the evaluation behind it.",
			"Made it usable three ways: upload an image on the site, call the HTTP API, or connect it to an AI assistant as an MCP server.",
			"Filed a U.S. provisional patent application on the method, as its inventor, in October 2026.",
			"Published where it can be wrong, so people know which results to check by hand.",
		],
		results: [
			"3rd place, 2026 Congressional App Challenge (Massachusetts's 5th District).",
			"Patent pending (U.S. provisional application, 2026).",
			"Live as a free public beta: web app, HTTP API and MCP server.",
		],
		media: [
			{
				kind: "image",
				src: "/images/projects/tia-result.jpg",
				width: 1600,
				height: 1151,
				alt: "A TIA report for a pale spring-sale banner: 4 of 4 text regions fail WCAG AA. The banner is shown with each text region outlined and numbered, and the findings list gives 'Spring sale' a contrast of 1.5 to 1 against the 3 to 1 it needs, marked Fail.",
				caption:
					"A report on one of the site's sample images: every piece of text is located, numbered and given its contrast ratio, what WCAG requires, and a verdict.",
			},
		],
		howItWorksNote:
			"How TIA works isn't public yet: the method is patent pending. The site explains what each result means and lists the cases where it can be wrong.",
		thread: {
			text: "Where it started: in sixth grade I built A11y Checker, which read a page's code too, so it couldn't see text inside images either.",
			id: "a11y-checker",
			label: "See A11y Checker (2021)",
		},
		tools: ["TypeScript", "React", "Next.js", "HTTP API", "MCP"],
		links: [
			{ label: "Try it: tia.dohunkim.xyz", href: "https://tia.dohunkim.xyz" },
			{ label: "API docs", href: "https://tia.dohunkim.xyz/docs/api" },
			{ label: "MCP server docs", href: "https://tia.dohunkim.xyz/docs/mcp" },
		],
	},
	{
		id: "horizon",
		themes: ["robotics", "automation"],
		featured: true,
		thumb: { src: "/images/projects/horizon-record-robots.jpg" },
		name: "Horizon & Zenith",
		summary: "World-record alliance; auto routine planner",
		title: "Horizon: a world-record alliance, and the Zenith auto planner",
		tagline: "A new community team that set the BIOBUZZ world record in its first season.",
		context: "FTC #36596 Horizon, a community team (Portland, OR) · BIOBUZZ season",
		dates: "2026–present",
		role: "Programming, business & CAD · Zenith developer",
		cover: {
			kind: "youtube",
			id: "OWhxMzci9P4",
			title: "BIOBUZZ world record: 354 points",
			caption: "The 354-point match, allied with 25631 Proxima Nova: Silicon Forest League Meet 2, December 12, 2026.",
		},
		why:
			"An autonomous routine is normally written as Java code and tested by redeploying to the robot. Zenith, the team's open-source planner, lets a team draw the routine on the field instead.",
		did: [
			"Programming, business and CAD for the team.",
			"Worked on Zenith's web editor and its planning core: teams draw a routine on the field, check it against the field, the match period and their robot's limits, and run it on the robot through Pedro Pathing without editing Java.",
		],
		results: [
			"BIOBUZZ world record: 354 points without penalties in an official match, allied with 25631 Proxima Nova (December 12, 2026).",
			"Before that, an unofficial record of 401 points, allied with 12808 ReVamped Robotics.",
			"Silicon Forest League Meets 1 and 2: ranked 1st at both (9–1 overall). Non-penalty OPR was 155.0 after the first, then 2nd in the world, and 171.2 after the second.",
		],
		media: [
			{
				kind: "youtube",
				id: "R7aMMV7TSXI",
				title: "Unofficial BIOBUZZ world record: 401 points",
				caption: "The earlier, unofficial 401-point match, allied with 12808 ReVamped Robotics.",
			},
			{
				kind: "image",
				src: "/images/projects/zenith-editor.jpg",
				width: 1600,
				height: 1000,
				alt: "Zenith's web editor in dark mode: an FTC field with a drawn autonomous path, the routine's steps listed on the left, and a problems panel at the bottom.",
				caption: "Zenith's editor: a routine drawn on the field, its steps on the left, and the problems it found listed below.",
			},
		],
		tools: ["Onshape", "TypeScript", "React", "Pedro Pathing"],
		links: [
			{ label: "World-record match (YouTube)", href: "https://www.youtube.com/watch?v=OWhxMzci9P4" },
			{ label: "FTCScout", href: "https://ftcscout.org/teams/36596" },
			{ label: "Zenith docs", href: "https://libraries.horizon36596.org/zenith/" },
			{ label: "horizon36596.org", href: "https://horizon36596.org" },
		],
	},
	{
		id: "decode-robot",
		themes: ["robotics"],
		thumb: { src: "/images/projects/decode-match-mti.jpg", position: "center 85%" },
		name: "DECODE robot",
		summary: "Drivetrain, lift, localization and auto-aim",
		title: "DECODE robot: drivetrain, lift and aiming software",
		tagline:
			"A robot that collects balls and launches them into a goal. I designed its drivetrain and lift, and wrote the code that tracks where it is and aims the shot.",
		context: "FTC #22489 Galactic Narwhal Chicken Effect (Diamond) · DECODE season",
		dates: "2025–2026",
		role: "Co-captain · CAD & programming",
		cover: {
			kind: "gallery",
			items: [
				{
					src: "/images/projects/decode-match-mti.jpg",
					width: 1024,
					height: 819,
					label: "In a match",
					note: "Multinational Tech Invitational, June 2026.",
					alt: "Robot 22489 on the DECODE field beside a pink robot, with a green ball and a purple ball in the air above them and drive teams watching from behind the field wall.",
					credit: mtiPhoto("Zach Clarke", "55390354788"),
				},
				{
					src: "/images/projects/decode-robot-mti.jpg",
					width: 1024,
					height: 1024,
					label: "The robot",
					note: "Intake on the left, turret on top, narwhal riding along.",
					alt: "Robot 22489 on a black stand: a black chassis with an intake roller at the front left and a turret on top holding a small stuffed narwhal.",
					credit: mtiPhoto("William Bailey", "55394541731"),
				},
			],
		},
		media: [
			{
				kind: "flow",
				title: "How the robot aims",
				caption: "The control loop I wrote, from sensors to shot. It runs many times a second, all match.",
				steps: [
					{
						label: "Sense",
						detail: "Odometry from tracking wheels every loop, plus a position from the camera whenever it sees an AprilTag on the field.",
					},
					{
						label: "Fuse",
						detail: "A Kalman filter combines the two. Camera readings arrive late, so each one corrects the moment it was taken.",
					},
					{
						label: "Aim",
						detail: "The turret turns to the goal from the fused position, and the flywheel holds its speed as the battery drains.",
					},
					{
						label: "Fire",
						detail: "The moment the robot's footprint enters a legal launch zone it starts shooting, and it stops if it leaves.",
					},
				],
			},
			{
				kind: "image",
				src: "/images/projects/decode-team-mti.jpg",
				width: 1024,
				height: 576,
				alt: "Seven members of FTC team 22489 in GNCE shirts behind their robot, in front of a Multinational Tech Invitational banner. Two of them wear narwhal hats.",
				caption: "The team and the robot at the Multinational Tech Invitational, June 2026.",
				credit: mtiPhoto("William Bailey", "55394726469"),
			},
		],
		why:
			"DECODE robots collect balls called artifacts and launch them into their alliance's goal. To score from anywhere on the field, the robot has to know exactly where it is and keep every shot the same as its battery runs down.",
		did: [
			"Designed the drivetrain and the lift in Onshape.",
			"Wrote the robot's localization, turret, shooter and lift code, and the auto-fire used in driver-controlled play.",
		],
		results: [
			"1st place, Control Award: Michiana Premier Event 2026. The award recognizes using sensors and software to make a robot play better.",
			"Inaugural Mechatronics Synergy Award: Multinational Tech Invitational 2026.",
			"Croft Division Finalist (alliance partner): Michiana Premier Event 2026.",
		],
		howItWorks: [
			"Clutch power-take-off (PTO) lift: FTC caps a robot at eight motors, so the lift borrows the drive motors through a servo-actuated clutch instead of needing its own.",
			"Localization: an extended Kalman filter fusing goBILDA Pinpoint odometry with Limelight AprilTag poses. Each late camera frame is matched against a ring buffer of odometry and corrects the moment it was captured; the filter's noise scales with how fast the robot is moving.",
			"Turret auto-aim from the fused pose, with angle-wrap handling, and a flywheel under PIDF velocity control with battery-voltage compensation.",
			"Auto-fire: a separating-axis collision test of the robot's footprint against the launch-zone polygons.",
		],
		tools: ["Onshape", "Java", "Pedro Pathing", "SolversLib", "Limelight", "goBILDA Pinpoint"],
		links: [
			// No CAD link: the Onshape document is private on purpose.
			{ label: "Robot code (GitHub)", href: "https://github.com/GNCE/DECODEv2-Ditto" },
		],
	},
	{
		id: "into-the-deep-claw",
		themes: ["robotics"],
		thumb: { src: "/images/projects/donutclaw.png", contain: true },
		name: "DonutClaw",
		summary: "Open-source claw for FTC's Into the Deep",
		title: "DonutClaw: an open-source robot claw",
		tagline: "A claw for picking up samples, the game pieces in FTC's Into the Deep season.",
		context: "FIRST Tech Challenge · Into the Deep season",
		dates: "2024–2025",
		role: "Claw CAD & mechanical design · robot code",
		// Renders come from the DonutClaw Onshape document itself. Don't use any
		// other claw pictures here.
		cover: {
			kind: "gallery",
			items: [
				{
					src: "/images/projects/donutclaw.png",
					width: 600,
					height: 340,
					label: "DonutClaw",
					note: "Closed. One servo on top turns two fingers that are geared together.",
					alt: "CAD render of DonutClaw closed: a servo on a dark plate, with two curved fingers geared together underneath.",
				},
				{
					src: "/images/projects/donutclaw-v4.png",
					width: 600,
					height: 340,
					label: "V4",
					note: "The latest version in the document, with its fingers open.",
					alt: "CAD render of DonutClaw V4 with its two hooked fingers open on either side of the servo and plates.",
				},
			],
		},
		did: [
			"Designed the claw in Onshape and published the CAD for anyone to use.",
			"Helped write the code for the 2025 Worlds robot.",
		],
		results: [
			"I designed it before joining FTC #22489, and it went on that team's robot for the 2025 FIRST World Championship.",
			"The team placed 2nd there for the Motivate Award (Jemison Division).",
		],
		tools: ["Onshape", "Java"],
		links: [
			{
				label: "Claw CAD (Onshape)",
				href: "https://cad.onshape.com/documents/2e5ebebe43c247d2291879a2/w/2564d9489293bfa6bdffefc9/e/33d929603717268545ab0c75",
			},
			{ label: "Worlds robot code (GitHub)", href: "https://github.com/GNCE/22489IntoTheDeepWorlds" },
		],
	},
	{
		id: "voya",
		themes: ["web"],
		thumb: { src: "/images/projects/voya-question.jpg" },
		name: "Voya",
		summary: "Physics problems inside a space mission",
		title: "Voya: a physics study game",
		tagline:
			"A choose-your-own-adventure game where you fly a relief crew to a space station by solving AP Physics C problems.",
		context: "Final project for AP Physics C",
		dates: "2026",
		role: "Developer",
		cover: {
			kind: "image",
			src: "/images/projects/voya-question.jpg",
			width: 1600,
			height: 1000,
			alt: "A question in Voya: an illustration of a pendulum hanging beside a rocket on the launch pad, and on the right a problem asking what period the crew should expect for the pendulum, with a box for the answer.",
			caption: "The first problem of the mission: the scene on the left is the diagram for the question on the right.",
		},
		did: [
			"Built the game: the scenes and their animations, the branching story, and the answer checking.",
			"Made wrong answers matter: they cost fuel, and the first one sends you through review problems before the mission continues.",
			"Randomized the numbers in the problems, so a second playthrough isn't the same.",
		],
		tools: ["TypeScript", "Next.js", "Tailwind CSS"],
		links: [{ label: "Play it: voya.dohunkim.xyz", href: "https://voya.dohunkim.xyz" }],
	},
	{
		id: "empower",
		themes: ["web"],
		thumb: { src: "/images/projects/empower-tutors.jpg" },
		name: "Empower Initiative site",
		summary: "Website for a student-run tutoring nonprofit",
		title: "Empower Initiative website",
		tagline:
			"The website of a student-run nonprofit that pairs high school volunteers with elementary and middle school students for free tutoring.",
		context: "Empower Initiative",
		dates: "2024–present",
		role: "Officer (Website Coordinator) & tutor",
		cover: {
			kind: "image",
			src: "/images/projects/empower-tutors.jpg",
			width: 1600,
			height: 1000,
			alt: "The Empower Initiative page for tutors, headed 'What our tutors do.', with hand-drawn stars, flowers and pencils around the text, and lists of benefits and responsibilities below.",
			caption: "The page that explains tutoring to new volunteers.",
		},
		did: [
			"Build and maintain the site as Website Coordinator, including its 2026 rewrite in Next.js.",
			"Tutor with the program.",
		],
		tools: ["TypeScript", "React", "Next.js", "Tailwind CSS"],
		links: [
			{ label: "empowerinit.org", href: "https://empowerinit.org" },
			{ label: "GitHub", href: "https://github.com/genius0412/empower" },
		],
	},
	{
		id: "configlib",
		themes: ["robotics", "automation"],
		thumb: { src: "/images/projects/configlib-frcdesignapp.png", position: "center top" },
		name: "ConfigLib",
		summary: "Open-source library of Onshape parts for FTC teams",
		title: "ConfigLib: configurable Onshape parts for FTC",
		tagline:
			"An open-source library of FTC parts for Onshape. The parts are configurable: teams set the size and options they need instead of modeling each one.",
		context: "Open source",
		dates: "",
		role: "Admin & major contributor",
		cover: {
			kind: "image",
			narrow: true,
			src: "/images/projects/configlib-frcdesignapp.png",
			width: 523,
			height: 722,
			alt: "The FRCDesignApp panel in Onshape with its FTCDesignLib tab open, listing part groups such as Fasteners & Hardware, Structure, Electronics, Gears & Gearboxes, Motors & Servos, Wheels and Linear Motion.",
			caption: "ConfigLib inside the FRCDesignApp for Onshape, where it appears as FTCDesignLib.",
		},
		did: ["Help run the project as an admin.", "One of the main contributors to the library."],
		results: ["Added to the FRCDesignApp, an Onshape app for inserting robot parts, in September 2026."],
		tools: ["Onshape"],
		links: [
			{
				label: "FRCDesignApp announcement",
				href: "https://www.chiefdelphi.com/t/major-update-to-the-frcdesignapp-and-support-for-ftc/524090",
			},
		],
	},
	{
		id: "solverslib",
		themes: ["robotics"],
		thumb: { src: "/images/projects/solverslib-docs.jpg", position: "left top" },
		name: "SolversLib docs",
		summary: "Docs for an FTC programming library",
		title: "SolversLib documentation",
		tagline: "SolversLib is a robotics programming library that FTC teams build their robot code on.",
		context: "Open source",
		dates: "",
		role: "Docs contributor",
		cover: {
			kind: "image",
			src: "/images/projects/solverslib-docs.jpg",
			width: 1600,
			height: 1000,
			alt: "The SolversLib docs open to the page on PID and PIDF controllers, with the list of features in a sidebar on the left.",
			caption: "The docs, open to the page on PID control.",
		},
		did: ["Write and maintain the documentation with its other contributors."],
		tools: ["Markdown", "GitBook"],
		links: [{ label: "docs.seattlesolvers.com", href: "https://docs.seattlesolvers.com" }],
	},
	{
		id: "ftcdesign",
		themes: ["robotics"],
		thumb: { src: "/images/projects/ftcdesign-home.jpg", position: "left top" },
		name: "FTCDesign",
		summary: "Guide to designing FTC robots",
		title: "FTCDesign",
		tagline: "A design-resource hub for FTC teams, from CAD basics to a competitive robot.",
		context: "Open source",
		dates: "",
		role: "Major contributor",
		cover: {
			kind: "image",
			src: "/images/projects/ftcdesign-home.jpg",
			width: 1600,
			height: 1000,
			alt: "FTCDesign's home page, headed 'Design FTC robots in Onshape', with links to a learning course, tutorials, a design handbook and mechanism examples.",
			caption: "The home page: a course, tutorials by difficulty, a handbook, and annotated mechanisms.",
		},
		did: ["One of the main contributors."],
		tools: ["Onshape"],
		links: [{ label: "ftcdesign.org", href: "https://www.ftcdesign.org" }],
	},
	{
		id: "a11y-checker",
		themes: ["accessibility"],
		thumb: { src: "/images/projects/a11y-checker-2021.jpg", position: "left top" },
		name: "A11y Checker",
		summary: "Desktop app that audits web pages for accessibility",
		title: "A11y Checker",
		tagline: "A desktop app that audits a web page for accessibility problems, built in sixth grade.",
		context: "2021 Congressional App Challenge",
		dates: "2021",
		role: "Developer",
		cover: {
			kind: "image",
			src: "/images/projects/a11y-checker-2021.jpg",
			width: 1600,
			height: 655,
			alt: "A11y Checker auditing github.com in 2021: counts of 11 errors, 92 warnings and 384 notices, and red error cards naming WCAG 2 AA rules, including a contrast ratio of 4.42 to 1 where 4.5 to 1 is required, each with the HTML that breaks it.",
			caption:
				"A11y Checker auditing github.com in October 2021: errors, warnings and notices, each with the WCAG rule it breaks and the HTML that breaks it.",
		},
		did: [
			"Built a desktop app, with Electron and React, where you enter a web address and get the page's accessibility problems sorted into errors, warnings and notices.",
			"Wrote the small Express server behind it, which runs automated WCAG 2 AA checks on the page with pa11y.",
		],
		results: ["2nd place, 2021 Congressional App Challenge (Office of Rep. Katherine Clark)."],
		thread: {
			text: "What it couldn't see: it read a page's code, so text inside images was invisible to it. Five years later, that gap became TIA.",
			id: "tia",
			label: "See TIA (2026)",
		},
		tools: ["TypeScript", "React", "Electron", "Express", "pa11y"],
		links: [{ label: "Demo video (YouTube)", href: "https://youtu.be/qvqzYHCsRM8" }],
	},
];

/** The project whose page is /projects/<id>, if it has one. */
export function projectById(id: string): HandsOnProject | undefined {
	return projects.find((p) => p.id === id);
}
