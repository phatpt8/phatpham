// Single source of truth for the static portfolio content shared by the
// /me and /me2 pages.

export const identity = {
  name: 'Phat Pham',
  role: 'Senior Software Engineer',
  location: 'Berlin, Germany',
  email: 'phatpt8@gmail.com',
  linkedin: 'https://www.linkedin.com/in/peter-pham8/',
  cvFile: 'ppham-resume.pdf',
  cvDownloadName: 'Phat_Pham_CV.pdf',
};

export const tagline =
  'I build customer-facing platforms and shape AI-native engineering workflows, from product discovery to verified release.';

export const about =
  'Senior full-stack engineer with 8+ years across travel, payments, public safety, and e-commerce. I use coding agents to accelerate implementation and test work, while product context, explicit guardrails, engineer review, and automated checks keep delivery grounded in user needs and safe to release.';

export const proofPoints = [
  { value: '20+', label: 'markets supported at Omio and Just Eat Takeaway' },
  { value: '42%', label: 'faster time to ship at Just Eat Takeaway' },
  { value: '60%', label: 'faster builds after Axon platform modernization' },
];

export const aiHarness = {
  title: 'AI-native engineering, with a harness around the work.',
  description: 'Coding agents help with implementation and AI-assisted tests. Engineers stay accountable for the requirements, review, and release decision.',
  steps: [
    { number: '01', title: 'Context', description: 'Give each task product goals, acceptance criteria, and the relevant codebase guidance.' },
    { number: '02', title: 'Guardrails', description: 'Set clear scope, constraints, and verification expectations before agent work begins.' },
    { number: '03', title: 'Human review', description: 'Check generated changes against the requirements. Treat agent output as a proposal that needs engineering judgment.' },
    { number: '04', title: 'Verify and improve', description: 'Run automated tests before release, then feed lessons into shared agent skills, MCP guidance, and tooling security.' },
  ],
};

export { default as sideProjects } from './side-projects.json';

export const titles = ['Software Engineer', 'Builder', 'Problem Solver', 'Visualizer'];

export const scrambleChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&';

export const quotes = [
  { text: 'The best way to predict the future is to invent it.', author: 'Alan Kay' },
  { text: 'Stay hungry, stay foolish.', author: 'Steve Jobs' },
  { text: 'The only way to do great work is to love what you do.', author: 'Steve Jobs' },
  { text: 'First, solve the problem. Then, write the code.', author: 'John Johnson' },
  { text: 'Simplicity is the ultimate sophistication.', author: 'Leonardo da Vinci' },
];

// Each role carries a single `accent` hex; per-page styling derives any tints it needs.
export const experience = [
  {
    title: 'Senior Fullstack Engineer',
    company: 'Omio.com',
    logo: 'https://www.google.com/s2/favicons?domain=omio.com&sz=64',
    accent: '#0077cc',
    period: '2025 – Present',
    location: 'Berlin, Germany',
    team: 'Platform Core & Payments',
    highlights: [
      'Owns features from discovery to rollout across booking, payment, ancillary, and search journeys in 20+ markets; turns user and business needs into technical requirements, success measures, and guardrails',
      'Ships customer-facing payment flows, REST API changes, and provider integrations; automates refund and chargeback report imports through scheduled SFTP and API jobs',
      'Tests booking and payment experiences with focused audiences, using acceptance, bookings, usage, A/B results, and survey feedback to guide refinement and rollout',
      'Uses coding agents with task context, explicit guardrails, human review, and automated verification; contributes improvements to shared agent guidance and tooling security',
      'Expanded Cypress end-to-end coverage across 20+ authentication, payment, account, and booking journeys; standardized monitoring, ADRs, investigation guides, and team playbooks',
    ],
  },
  {
    title: 'Senior Frontend Engineer',
    company: 'Just Eat Takeaway',
    logo: 'https://www.google.com/s2/favicons?domain=justeattakeaway.com&sz=64',
    accent: '#ff8000',
    period: '2022 – 2025',
    location: 'Berlin, Germany',
    team: 'Core Platform',
    highlights: [
      'Led React architecture for a central ordering platform used by 10+ teams across 20+ countries, building reusable applications, components, and native webviews',
      'Partnered with product, UX, and backend teams to ship accessible, responsive, cross-browser flows and improve performance using Core Web Vitals, RUM, and heatmaps',
      'Reduced time to ship from 12 to 7 days (42%), cut engineer ramp-up by 30%, and mentored four engineers',
      'Built and maintained unit, integration, and end-to-end coverage with Jest, Testing Library, and Cypress; worked with Sentry and Datadog for production telemetry',
    ],
  },
  {
    title: 'Senior Fullstack Engineer',
    company: 'Axon (taser.com)',
    logo: 'https://www.google.com/s2/favicons?domain=axon.com&sz=64',
    accent: '#ffd100',
    period: '2019 – 2022',
    location: 'Remote',
    team: 'Core Platform',
    highlights: [
      'Migrated the global web platform from C# and JavaScript to TypeScript and React, reducing build times by 60% and service latency by 30%',
      'Maintained 99% uptime and p95 latency below 100 ms across services in the US, Australia, and EU',
      'Built accessible shared components and REST/gRPC services on Kubernetes, with structured logs and OpenTelemetry traces',
    ],
  },
  {
    title: 'Senior Frontend Engineer',
    company: 'Lazada (Alibaba Group)',
    logo: 'https://www.google.com/s2/favicons?domain=lazada.com&sz=64',
    accent: '#f0164e',
    period: '2017 – 2019',
    location: 'Vietnam',
    team: 'Checkout & Payments',
    highlights: [
      'Built checkout and payment flows for a high-traffic regional marketplace, tracking conversion and payment success alongside transaction health and wallet adoption',
      'Maintained 99% service uptime and built an internal incident and risk-management tool used by Alibaba GOC 911 to speed escalation and resolution',
    ],
  },
];

export const earlier = [
  {
    role: 'Fullstack Engineer',
    company: 'Apiumhub',
    logo: null,
    description: 'React & Node.js delivery for SaaS clients.',
  },
  {
    role: 'JavaScript Developer',
    company: 'FPT Online (vnexpress.net)',
    logo: 'https://www.google.com/s2/favicons?domain=vnexpress.net&sz=64',
    description: "Frontend for Vietnam's largest online newspaper.",
  },
];

export const skills = {
  'Frontend & UX': ['TypeScript', 'React', 'Next.js', 'Design systems', 'Accessibility', 'Core Web Vitals'],
  'Backend & APIs': ['Node.js', 'REST', 'GraphQL', 'gRPC', 'Payment integrations', 'Microservices'],
  'Cloud & delivery': ['AWS', 'GCP', 'Azure', 'Kubernetes', 'Terraform', 'Argo CD'],
  'Testing & operations': ['Jest', 'Testing Library', 'Cypress', 'Playwright', 'Datadog', 'OpenTelemetry'],
  'Product engineering': ['Experimentation', 'Production observability', 'Technical discovery', 'Cross-team delivery'],
  'AI-native engineering': ['Coding agents', 'AI-assisted tests', 'Task context', 'Guardrails', 'Human review', 'MCP guidance', 'Tooling security'],
};

export const education = {
  degree: 'B.Sc. Computer Science',
  school: 'FPT Greenwich University (UK), Vietnam',
  period: '2011–2016',
};

// hex (#rrggbb) -> "r, g, b" for building rgba() tints from a single accent.
export function hexToRgbTriplet(hex) {
  const h = hex.replace('#', '');
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  return `${r}, ${g}, ${b}`;
}
