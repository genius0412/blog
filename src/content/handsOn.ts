// Hands-on project portfolio, rendered at /projects.
//
// Written for applications that ask for "a well-organized, publicly available
// portfolio" of hands-on, maker or design work and say not to link a résumé or
// a generic personal page (RSI's optional Hands-On Project Portfolio field is
// the one it was built for). So it is narrower and deeper than /portfolio:
// only things I designed, built or programmed, each saying what I personally
// did, what came of it, and where to check it. Every claim should be
// verifiable from a public link on the same card, and must agree with
// data.ts and the résumé.

import type { Link } from "./data";

export type ProjectMedia =
	| { kind: "image"; src: string; width: number; height: number; alt: string; caption: string }
	| { kind: "youtube"; id: string; title: string; caption: string };

export type HandsOnProject = {
	id: string;
	title: string;
	/** Team or organization, and the season or setting. */
	context: string;
	dates: string;
	/** What I personally did. */
	role: string;
	summary: string;
	/** Concrete things I designed, built or wrote. */
	built?: string[];
	/** Outcomes: awards, records, usage. */
	results?: string[];
	tools: string[];
	links: Link[];
	media?: ProjectMedia;
	/** In-site write-up with more depth. */
	detailHref?: string;
	/** Show DSIM's live player and match counts (fetched at render time). */
	liveStats?: "dsim";
};

export type HandsOnSection = {
	id: string;
	label: string;
	tagline: string;
	/** Which portfolio category's icon and colors the section borrows. */
	style: "robotics" | "software";
	projects: HandsOnProject[];
};

/** Smaller ongoing contributions: one line each, no card. */
export type Contribution = { title: string; role: string; description: string; link?: Link };

export const handsOnIntro = {
	title: "Hands-On Projects",
	lead:
		"Robots I've designed and programmed, and software I've built for the FIRST Tech Challenge community. Each entry says what I did myself, what came of it, and where to check the work: CAD, code, video, or the live product.",
};

export const handsOnSections: HandsOnSection[] = [
	{
		id: "robots",
		label: "Competition robots",
		tagline: "Mechanisms modeled in Onshape, and the code that controls them.",
		style: "robotics",
		projects: [
			{
				id: "decode-robot",
				title: "DECODE robot: drivetrain, clutch PTO lift & control software",
				context: "FTC #22489 Galactic Narwhal Chicken Effect (Diamond) · DECODE season",
				dates: "2025–2026",
				role:
					"Co-captain. I designed the drivetrain and lift in CAD, and wrote the robot's localization, turret, shooter and lift code.",
				summary:
					"DECODE robots collect balls called artifacts and launch them into their alliance's goal. Ours was a mecanum robot with an intake, on-board storage, a turreted flywheel shooter, and a lift.",
				built: [
					"Drivetrain and clutch power-take-off (PTO) lift, modeled in Onshape and published as open-source CAD. FTC caps a robot at eight motors, so the lift borrows the drive motors through a servo-actuated clutch instead of needing its own.",
					"Localization: an extended Kalman filter that fuses goBILDA Pinpoint odometry with Limelight AprilTag poses. Camera frames arrive late, so each one is matched against a ring buffer of odometry and corrects the moment it was captured; the filter's noise scales with how fast the robot is moving.",
					"Turret auto-aim at the goal from the fused pose, with angle-wrap handling, and a flywheel under PIDF velocity control with battery-voltage compensation, so shot speed holds as the battery drains.",
					"Auto-fire: a separating-axis collision test of the robot's footprint against the launch-zone polygons starts shooting the moment the robot enters a legal zone, and stops if it leaves.",
				],
				results: [
					"1st place, Control Award: Michiana Premier Event 2026. The award recognizes using sensors and software to make a robot play better.",
					"Inaugural Mechatronics Synergy Award: Multinational Tech Invitational 2026.",
					"Croft Division Finalist (alliance partner): Michiana Premier Event 2026.",
				],
				tools: ["Onshape", "Java", "Pedro Pathing", "SolversLib", "Limelight", "goBILDA Pinpoint"],
				links: [
					{
						label: "Onshape CAD",
						href: "https://cad.onshape.com/documents/8dbb6ec5b64ba5d9556668ce/w/7242710ea56febb23e213c1a/e/cf81280e74517a36b814bdf1",
					},
					{ label: "Robot code (GitHub)", href: "https://github.com/GNCE/DECODEv2-Ditto" },
				],
			},
			{
				id: "horizon",
				title: "Horizon: a world-record BIOBUZZ alliance, and the Zenith auto planner",
				context: "FTC #36596 Horizon, a community team (Portland, OR) · BIOBUZZ season",
				dates: "2026–present",
				role: "Programming, business and CAD for the team; I also worked on Zenith, the team's open-source autonomous planner.",
				summary:
					"Horizon is a new community team. In its first season it set an unofficial BIOBUZZ world record with an alliance partner, and ranked 1st at its first league meet.",
				built: [
					"Zenith: teams draw an autonomous routine on the field, check it against the field, the match period and their robot's limits, and run it on the robot through Pedro Pathing without editing Java. I worked on its web editor and its planning core.",
				],
				results: [
					"Unofficial BIOBUZZ world record: 401 points, allied with 12808 ReVamped Robotics.",
					"Silicon Forest League Meet 1: ranked 1st (4–1), with a non-penalty OPR of 155.0, then 2nd in the world.",
				],
				tools: ["Onshape", "TypeScript", "React", "Pedro Pathing"],
				links: [
					{ label: "World-record match (YouTube)", href: "https://www.youtube.com/watch?v=R7aMMV7TSXI" },
					{ label: "FTCScout", href: "https://ftcscout.org/teams/36596" },
					{ label: "Zenith docs", href: "https://libraries.horizon36596.org/zenith/" },
					{ label: "horizon36596.org", href: "https://horizon36596.org" },
				],
				media: {
					kind: "youtube",
					id: "R7aMMV7TSXI",
					title: "Unofficial BIOBUZZ world record: 401 points",
					caption: "The 401-point match, allied with 12808 ReVamped Robotics.",
				},
			},
			{
				id: "into-the-deep-claw",
				title: "Into the Deep: open-source claw",
				context: "FTC #22489 Galactic Narwhal Chicken Effect (Diamond) · Into the Deep season",
				dates: "2024–2025",
				role: "Designed the claw in Onshape and helped write the robot code.",
				summary:
					"A claw for grabbing and placing samples and specimens, Into the Deep's game pieces, released publicly so other teams could use or adapt it.",
				results: [
					"The team reached the FIRST World Championship (Jemison Division) and placed 2nd for the Motivate Award.",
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
		],
	},
	{
		id: "software",
		label: "Software",
		tagline: "A simulator FTC drivers practice on, and an accessibility tool.",
		style: "software",
		projects: [
			{
				id: "dsim",
				title: "DSIM: online FTC driving simulator",
				context: "My own project, free to play · playdsim.com",
				dates: "2025–present",
				role: "Founder and main programmer: the simulation, networking, ranked backend and interface.",
				summary:
					"Drivers practice the current FTC game in a browser, with no robot or field, alone or online against others, 1v1 and 2v2, on a ranked ladder. It covers BIOBUZZ, DECODE and Chain Reaction.",
				built: [
					"A deterministic simulation core: a pure state machine driven by per-tick inputs and a seeded random generator. The same inputs always produce the same match, which is what makes server authority, replays and headless testing possible.",
					"Physics modeled on real FTC hardware (goBILDA wheel geometry, a motor torque–speed curve, per-drivetrain traction and mass) and scoring taken from each season's competition manual. Every game runs in 2D; BIOBUZZ also runs in full 3D.",
					"An authoritative Node WebSocket server, deployed in several regions, that streams delta-encoded snapshots at 30 Hz. Clients only draw what the server decides, so a modified client has no way to submit a fake result.",
					"A Glicko-2 ranked ladder, saved replays, and per-game leaderboards and records.",
					"More than 8,100 automated headless checks across all three games.",
				],
				tools: ["TypeScript", "React", "Vite", "Rapier physics", "Three.js", "Node.js", "WebSockets", "PostgreSQL"],
				links: [
					{ label: "playdsim.com", href: "https://www.playdsim.com" },
					{ label: "GitHub", href: "https://github.com/genius0412/dsim" },
				],
				media: {
					kind: "image",
					src: "/images/projects/dsim-biobuzz-3d.jpg",
					width: 800,
					height: 477,
					alt: "DSIM's 3D view of the BIOBUZZ field at the start of a solo practice match, with the robot at its starting position and the score bar below.",
					caption: "BIOBUZZ in DSIM's 3D mode, at the start of a solo practice match.",
				},
				detailHref: "/projects/dsim",
				liveStats: "dsim",
			},
			{
				id: "a11y-checker",
				title: "A11y Checker",
				context: "2021 Congressional App Challenge",
				dates: "2021",
				role: "Developer.",
				summary:
					"A desktop app that runs automated WCAG accessibility checks on a web page and lists the problems it finds.",
				results: ["2nd place, 2021 Congressional App Challenge (Office of Rep. Katherine Clark)."],
				tools: ["TypeScript", "React", "Electron", "Express", "pa11y"],
				links: [{ label: "Demo (YouTube)", href: "https://youtu.be/qvqzYHCsRM8" }],
			},
		],
	},
];

export const contributionsIntro = {
	label: "For other teams",
	tagline: "Ongoing work on tools and teaching that other FTC teams use.",
};

export const contributions: Contribution[] = [
	{
		title: "ConfigLib",
		role: "Admin & major contributor",
		description: "An open-source library of Onshape parts for FTC teams.",
	},
	{
		title: "SolversLib",
		role: "Docs contributor",
		description: "I write and maintain the docs for SolversLib, an FTC robotics programming library.",
		link: { label: "docs.seattlesolvers.com", href: "https://docs.seattlesolvers.com" },
	},
	{
		title: "FTCDesign",
		role: "Major contributor",
		description: "A design-resource hub for FTC teams.",
		link: { label: "ftcdesign.org", href: "https://www.ftcdesign.org" },
	},
	{
		title: "Weston Robotics",
		role: "Program-wide mentor",
		description:
			"I mentor the program's FTC teams on motor control, PID tuning, battery voltage compensation, and path following.",
	},
];
