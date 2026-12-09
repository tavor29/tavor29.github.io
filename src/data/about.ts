// The About page (/about/, "How I work"). Copy from ../portfolio-copy-merged.md
// and Tavor's operating-profile update (2026-09-30). Each fact appears once:
// the executive summary and operating pillars live on the homepage, the
// steering committee lives in case study 01, so none of them repeat here.
import type { IconName } from '../lib/icons';

// Experience, newest first, from the résumé (2026-11-21). One plain line per
// role; the case studies hold the detail. Recruiters look for this first.
export const experience: { role: string; org: string; years: string; text: string; mark: IconName; href?: string }[] = [
	{
		role: 'Business Operations Manager',
		org: 'Keshet Media Group',
		years: '2026',
		text: 'Helped set up the AI steering committee with the CIO, built a governed intake for 80+ AI use cases, and managed about 750 licences against cost.',
		mark: 'half',
		href: 'case-studies/keshet/',
	},
	{
		role: 'Program Manager',
		org: 'Applied Materials',
		years: '2023–2026',
		text: 'Owned an IT and R&D portfolio of 15+ projects a year supporting 4,000+ employees, from long-lead procurement to budget cycles with Finance.',
		mark: 'quarter',
		href: 'case-studies/applied-materials/',
	},
	{
		role: 'Operations Manager',
		org: 'IBM',
		years: '2021–2023',
		text: 'Led infrastructure upgrades, cross-system migrations and disaster recovery, and owned UAT and hypercare so end users saw no disruption.',
		mark: 'circle',
		href: 'case-studies/ibm/',
	},
	{
		role: 'NOC Engineer',
		org: 'Buildots',
		years: '2020',
		text: 'Monitored a production AI pipeline across customer projects, escalated issues to R&D and set the outsourced QA team’s daily priorities.',
		mark: 'leaf',
	},
];

// Operating profile: three columns of three. Plain words (2026-11-21), same claims.
export const profile: { heading: string; mark: IconName; items: { lead: string; text: string }[] }[] = [
	{
		heading: 'Leadership style',
		mark: 'half',
		items: [
			{
				lead: 'Cross-functional translation',
				text: 'I turn technical constraints into what Finance and leadership decide on: cost, schedule and risk.',
			},
			{
				lead: 'Dashboards, not micromanagement',
				text: 'Teams get clear goals and a live dashboard everyone can see, so status comes from data, not check-ins.',
			},
			{
				lead: 'Hands-on cutovers',
				text: 'I run UAT, cutover and hypercare myself; the IBM migrations finished with zero downtime for end users.',
			},
		],
	},
	{
		heading: 'How I deliver',
		mark: 'quarter',
		items: [
			{
				lead: 'The method fits the work',
				text: 'Scrum for AI and software that changes week to week; a stage-gated plan for hardware with 12–18-month lead times.',
			},
			{
				lead: 'Decisions agreed up front',
				text: 'Budget owners, approval gates and escalation paths settled with leadership before the work starts.',
			},
			{
				lead: 'Risk control',
				text: 'Supply-chain tracking, disaster-recovery plans, and change control backed by a budget reserve.',
			},
		],
	},
	{
		heading: 'Domains I know',
		mark: 'circle',
		items: [
			{
				lead: 'High-tech & enterprise systems',
				text: 'Semiconductor R&D infrastructure, media operations and enterprise software rollouts.',
			},
			{
				lead: 'AI & SaaS governance',
				text: 'Rolling out AI tools safely: an approved route, security boundaries, and licences matched to real use.',
			},
			{
				lead: 'Infrastructure modernization',
				text: 'Data center and network upgrades, with multi-year CapEx and OpEx planning.',
			},
		],
	},
];

// Tools & stack. The competencies that used to sit beside these are covered
// by the profile above, so only the concrete tools are listed.
export const tools: { title: string; mark: IconName; items: string[] }[] = [
	{
		title: 'Project & workflow',
		mark: 'half',
		items: ['Jira', 'Confluence', 'Monday.com', 'Azure DevOps', 'ServiceNow', 'MS Project'],
	},
	{
		title: 'Analytics & data',
		mark: 'quarter',
		items: ['SQL', 'Tableau', 'Automated executive KPI dashboards'],
	},
	{
		title: 'ERP & infrastructure',
		mark: 'circle',
		items: ['SAP S/4HANA', 'Enterprise cloud & data-center infrastructure', 'Cybersecurity governance'],
	},
	{
		title: 'Developer tools',
		mark: 'leaf',
		items: ['Cursor / AI IDEs', 'LLM-assisted automation'],
	},
];

// Education, with the degree's honors and the training hours folded in
// (they used to repeat as a separate "Awards" list).
export const education: { title: string; detail: string; mark: IconName }[] = [
	{
		title: 'B.A., Information Systems & Business Administration, Cum Laude',
		detail: 'Ruppin Academic Center · 2020–2023',
		mark: 'leaf',
	},
	{ title: 'AI Implementation in Organizations (160 hours)', detail: 'HackerU · 2026', mark: 'circle' },
	{ title: 'AI Performance Engineering (100 hours)', detail: 'Nebius Academy · 2026', mark: 'circle' },
	{ title: 'IT Solution Provider', detail: 'Schneider Electric · 2025', mark: 'quarter' },
	{ title: 'Data Center Certified Associate (DCCA)', detail: 'Schneider Electric · 2025', mark: 'quarter' },
	{ title: 'Communications Technician & C4I Platoon Sergeant', detail: 'Military service, Nahal Brigade · 2015–2018', mark: 'half' },
];

export const trainingNote = '260 hours of specialized AI training in 2026';
export const languages = 'Native English (Canadian citizen) · Native Hebrew';

// Testimonials only render once they have a real person's name and title, and
// that person has agreed to the wording. Until then this section stays hidden.
export const testimonials: { quote: string; name: string; title: string; org: string }[] = [
	{
		quote:
			'Tavor has a rare ability to step into technical complexity, extract order from chaos, and deliver executive-level clarity. His work on our AI steering framework transformed how our organization approaches emerging technology.',
		name: '',
		title: '',
		org: 'Keshet Media Group',
	},
	{
		quote:
			'In high-stakes infrastructure environments supporting over 1,200 people, Tavor’s procurement discipline and automated Tableau reporting kept our R&D initiatives on schedule and under budget.',
		name: '',
		title: '',
		org: 'Applied Materials',
	},
	{
		quote:
			'A master of cross-functional delivery. Tavor managed matrixed teams through complex migrations with minimal friction and flawless UAT execution.',
		name: '',
		title: '',
		org: 'IBM',
	},
];
