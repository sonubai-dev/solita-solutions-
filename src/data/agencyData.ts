export const AGENCY_CONTACT = {
  name: 'Solita Solutions',
  location: 'Gaya, Bihar, India',
  whatsappNumber: '919341718066',
  whatsappDisplay: '+91 93417 18066',
  whatsappUrl: 'https://wa.me/919341718066',
  email: 'help.solita@gmail.com',
  zellonUrl: 'https://zellonai.online',
  vistaroUrl: 'https://vistaroai.online',
} as const;

export const NAV_LINKS = [
  { label: 'Products', href: '#products' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Scope', href: '#scope' },
] as const;

export type WorkflowPreviewId = 'whatsapp' | 'agent' | 'review';

export interface WorkflowPreviewItem {
  id: WorkflowPreviewId;
  tabLabel: string;
  heading: string;
  summary: string;
  steps: {
    stepNumber: string;
    label: string;
    detail: string;
    tone: 'accent' | 'secondary' | 'highlight' | 'alert';
  }[];
}

export const HERO_WORKFLOWS: WorkflowPreviewItem[] = [
  {
    id: 'whatsapp',
    tabLabel: 'WhatsApp Flow',
    heading: 'Inquiry to booked slot inside WhatsApp',
    summary: 'Capture inbound leads, qualify intent automatically, and hand off warm conversations to your team without spreadsheets.',
    steps: [
      {
        stepNumber: '01',
        label: 'Inbound message received',
        detail: 'Customer messages from QR stand, ad click, or missed call auto-SMS.',
        tone: 'secondary',
      },
      {
        stepNumber: '02',
        label: 'Structured reply & qualification',
        detail: 'Menu asks service interest, preferred day, and area automatically.',
        tone: 'accent',
      },
      {
        stepNumber: '03',
        label: 'CRM log & owner handoff',
        detail: 'Summary lands in your sheet or inbox with a direct reply link.',
        tone: 'highlight',
      },
    ],
  },
  {
    id: 'agent',
    tabLabel: 'AI Agent',
    heading: 'Internal assistant wired to real ops',
    summary: 'Draft responses, route tickets, and summarize daily business logs inside the tools your staff already open.',
    steps: [
      {
        stepNumber: '01',
        label: 'Trigger from form or inbox',
        detail: 'New inquiry, feedback note, or support email enters the queue.',
        tone: 'secondary',
      },
      {
        stepNumber: '02',
        label: 'Classify & draft next action',
        detail: 'Sorts urgency, matches service rules, and prepares a clear reply.',
        tone: 'accent',
      },
      {
        stepNumber: '03',
        label: 'Human approval before send',
        detail: 'Your team reviews sensitive items before anything goes out.',
        tone: 'highlight',
      },
    ],
  },
  {
    id: 'review',
    tabLabel: 'Review Triage',
    heading: 'Public 5-star lift, private issue catch',
    summary: 'QR feedback flow powered by ZellonAI separates delighted customers from unhappy experiences right at the table or counter.',
    steps: [
      {
        stepNumber: '01',
        label: 'Customer scans counter QR',
        detail: 'Single tap opens a mobile-fast 1 to 5 star experience check.',
        tone: 'secondary',
      },
      {
        stepNumber: '02',
        label: '4–5 stars go to Google Review',
        detail: 'Happy guests are guided directly to your public review link.',
        tone: 'accent',
      },
      {
        stepNumber: '03',
        label: '1–3 stars open private triage',
        detail: 'Low ratings alert management privately so issues get fixed fast.',
        tone: 'alert',
      },
    ],
  },
];

export type ProductTabId = 'all' | 'zellon' | 'vistaro' | 'misscall';

export interface ProductItem {
  id: Exclude<ProductTabId, 'all'>;
  name: string;
  domainLabel: string;
  category: string;
  pricingNote?: string;
  summary: string;
  features: string[];
  ctaLabel: string;
  externalUrl?: string;
  secondaryNote: string;
}

export const FLAGSHIP_PRODUCTS: ProductItem[] = [
  {
    id: 'zellon',
    name: 'ZellonAI',
    domainLabel: 'zellonai.online',
    category: 'Local Business Reviews',
    pricingNote: '₹99 starter entry',
    summary:
      'QR feedback and Google review workflow built for local businesses. Routes satisfied guests straight to Google while catching negative feedback in private issue triage before it goes public.',
    features: [
      'Counter & table QR feedback flow',
      'Private issue triage for 1–3 star ratings',
      'Direct Google review prompt for happy guests',
      'Partner program for agencies & resellers',
    ],
    ctaLabel: 'Open ZellonAI',
    externalUrl: AGENCY_CONTACT.zellonUrl,
    secondaryNote: '₹99 starter · Partner program open',
  },
  {
    id: 'vistaro',
    name: 'VistaroAI',
    domainLabel: 'vistaroai.online',
    category: 'Creator & Brand Content',
    summary:
      'Storyboard and multi-panel grid slicer designed for creators and marketing teams. Slice visuals once and export PNG panels, bundled ZIP archives, and LinkedIn PDF carousels with consistent styling.',
    features: [
      'Consistent multi-panel storyboard styling',
      'Clean grid slicer for social carousels',
      'Exports individual PNGs and bundled ZIP',
      'Ready-to-post LinkedIn PDF carousel export',
    ],
    ctaLabel: 'Open VistaroAI',
    externalUrl: AGENCY_CONTACT.vistaroUrl,
    secondaryNote: 'PNG · ZIP · LinkedIn PDF',
  },
  {
    id: 'misscall',
    name: 'Missed Call to SMS Android App',
    domainLabel: 'Native Android Utility',
    category: 'Zero-Server Telephony',
    summary:
      'Zero-server native SIM auto-reply for missed business calls. Runs directly on an Android handset to acknowledge missed callers immediately with your custom SMS, WhatsApp link, or booking details.',
    features: [
      'Zero external server or monthly gateway bill',
      'Triggers automatically via native device SIM',
      'Custom reply templates for shop hours & links',
      'Duplicate-call cooldown to prevent spam',
    ],
    ctaLabel: 'View Details',
    secondaryNote: 'Android · Native SIM · Zero server',
  },
];

export const MISSCALL_DRAWER_DETAILS = {
  title: 'Missed Call to SMS Android App',
  subtitle: 'Zero-server native SIM auto-reply for missed business calls',
  overview:
    'Built for clinics, salons, cafes, and service shops that lose inquiries whenever the front desk is busy. The app listens for missed calls directly on your business Android phone and sends a personalized SMS using your own SIM plan—no cloud middleware, no third-party SMS wallet, and no recurring server hosting.',
  architecture: [
    {
      title: '1. On-device call listener',
      detail: 'Detects unanswered inbound calls locally using standard Android telephony callbacks.',
    },
    {
      title: '2. Smart cooldown filter',
      detail: 'Skips duplicate repeat calls inside your configured window so customers never get double-texted.',
    },
    {
      title: '3. Native SIM SMS dispatch',
      detail: 'Sends your custom message—such as your WhatsApp catalog link, address, or callback timing—directly from the handset.',
    },
  ],
  permissions: [
    'Phone / Call State access — strictly to detect when an inbound call goes unanswered.',
    'SMS Send access — strictly to deliver your pre-configured auto-reply message via the device SIM.',
    'No call audio recording, no cloud contact syncing, and no third-party server storage.',
  ],
  idealFor: ['Clinics & Diagnostics', 'Salons & Studios', 'Cafes & Catering', 'Local Retail & Repair Desks'],
};

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  shortLabel: string;
  span: 'wide' | 'narrow';
  outcome: string;
  deliverables: string[];
}

export const AGENCY_SERVICES: ServiceItem[] = [
  {
    id: 'whatsapp-automation',
    index: '01',
    title: 'WhatsApp Automation',
    shortLabel: 'WhatsApp Automation',
    span: 'wide',
    outcome:
      'Turn scattered chats into predictable follow-ups, booking confirmations, and instant customer replies connected to your lead sheet or CRM.',
    deliverables: [
      'Click-to-WhatsApp intake & qualification flows',
      'Instant auto-replies, catalogs & menu routing',
      'Missed-call recovery & appointment reminders',
      'Owner handoff alerts with conversation summary',
    ],
  },
  {
    id: 'email-crm-flows',
    index: '02',
    title: 'Email Marketing & CRM Flows',
    shortLabel: 'Email Marketing & CRM Flows',
    span: 'narrow',
    outcome:
      'Keep leads warm and repeat buyers coming back with structured onboarding sequences, follow-up nudges, and clean pipeline stages.',
    deliverables: [
      'Lead capture & segmented contact pipelines',
      'Welcome, follow-up & reactivation sequences',
      'Campaign templates tuned for mobile reading',
    ],
  },
  {
    id: 'custom-web-mobile',
    index: '03',
    title: 'Custom Web & Mobile Apps',
    shortLabel: 'Custom Web & Mobile Apps',
    span: 'narrow',
    outcome:
      'Fast, maintainable customer portals, landing funnels, and Android utilities designed around how your team actually operates day to day.',
    deliverables: [
      'Responsive React & TypeScript web applications',
      'Android apps & lightweight internal utilities',
      'Clean Netlify/cloud deployments with zero bloat',
    ],
  },
  {
    id: 'ai-agents-tools',
    index: '04',
    title: 'AI Agents & Internal Tools',
    shortLabel: 'AI Agents & Internal Tools',
    span: 'wide',
    outcome:
      'Replace repetitive copy-pasting with practical AI helpers for triage, drafting replies, extracting form data, and preparing daily ops summaries.',
    deliverables: [
      'Lead triage, tagging & draft-reply assistants',
      'Document, quote & inquiry extraction workflows',
      'Human-in-the-loop review queues before dispatch',
      'Custom dashboards linking WhatsApp, sheets & APIs',
    ],
  },
];

export const PROCESS_STEPS = [
  {
    index: '01',
    title: 'Audit',
    summary:
      'We walk through your current lead sources, manual bottlenecks, missed calls, and response gaps on a short discovery thread or call.',
    output: 'Written scope map & prioritized build checklist',
  },
  {
    index: '02',
    title: 'System Build',
    summary:
      'We engineer your automation flows, web/mobile app screens, or AI helpers using clean, auditable code with real test runs alongside your team.',
    output: 'Working staging build ready for live dry-runs',
  },
  {
    index: '03',
    title: 'Launch & Iterate',
    summary:
      'We ship to production, hand over clear usage notes, monitor early edge cases, and refine messaging or rules based on real customer traffic.',
    output: 'Live system, handoff docs & iteration support',
  },
] as const;

export const SCOPE_OFFERINGS = [
  { id: 'whatsapp-automation', label: 'WhatsApp Automation', group: 'Service' },
  { id: 'email-crm-flows', label: 'Email Marketing & CRM Flows', group: 'Service' },
  { id: 'custom-web-mobile', label: 'Custom Web & Mobile Apps', group: 'Service' },
  { id: 'ai-agents-tools', label: 'AI Agents & Internal Tools', group: 'Service' },
  { id: 'zellon', label: 'ZellonAI (QR Reviews & Triage)', group: 'Product' },
  { id: 'vistaro', label: 'VistaroAI (Carousel Slicer)', group: 'Product' },
  { id: 'misscall', label: 'Missed Call to SMS App', group: 'Product' },
] as const;

export const BUSINESS_TYPES = [
  'Cafe',
  'Salon',
  'Clinic',
  'Retail',
  'SaaS',
  'Creator',
] as const;

export type BusinessType = (typeof BUSINESS_TYPES)[number];

export interface ScopeInput {
  offerings: string[];
  businessType: BusinessType | '';
  city: string;
  contactName: string;
  notes: string;
}

export function buildScopeBrief(input: ScopeInput): string {
  const selectedLabels = SCOPE_OFFERINGS.filter((item) =>
    input.offerings.includes(item.id)
  ).map((item) => item.label);

  const lines = [
    'Solita Solutions — Project Brief',
    '--------------------------------',
    `Selected Focus: ${selectedLabels.length > 0 ? selectedLabels.join(', ') : 'Not selected yet'}`,
    `Business Type: ${input.businessType || 'Not selected yet'}`,
    `City / Region: ${input.city.trim() || 'Not entered yet'}`,
  ];

  if (input.contactName.trim()) {
    lines.push(`Name: ${input.contactName.trim()}`);
  }

  if (input.notes.trim()) {
    lines.push(`Workflow / Goal: ${input.notes.trim()}`);
  }

  lines.push('');
  lines.push('Please share next steps for an Audit call.');

  return lines.join('\n');
}

export function buildWhatsAppBriefUrl(brief: string): string {
  return `${AGENCY_CONTACT.whatsappUrl}?text=${encodeURIComponent(brief)}`;
}

export function buildMailtoBriefUrl(input: ScopeInput, brief: string): string {
  const subjectParts = ['Solita Solutions Inquiry'];
  if (input.businessType) {
    subjectParts.push(input.businessType);
  }
  if (input.city.trim()) {
    subjectParts.push(input.city.trim());
  }
  return `mailto:${AGENCY_CONTACT.email}?subject=${encodeURIComponent(
    subjectParts.join(' — ')
  )}&body=${encodeURIComponent(brief)}`;
}

export type LegalDrawerType = 'privacy' | 'terms' | 'compliance';

export interface LegalDocument {
  id: LegalDrawerType;
  title: string;
  updatedLabel: string;
  intro: string;
  sections: { heading: string; body: string }[];
}

export const LEGAL_DOCUMENTS: Record<LegalDrawerType, LegalDocument> = {
  privacy: {
    id: 'privacy',
    title: 'Privacy Policy',
    updatedLabel: 'Solita Solutions · Gaya, Bihar, India',
    intro:
      'This website operates as a static informational and project-scoping site hosted on Netlify. We keep data collection minimal and transparent.',
    sections: [
      {
        heading: 'Scope Builder & Direct Messages',
        body: 'Selections made in the Interactive Scope Calculator stay strictly inside your browser session to generate your WhatsApp or email brief. Nothing is saved to a remote database or sold to third-party brokers when you browse this site.',
      },
      {
        heading: 'Voluntary Communications',
        body: 'When you choose to message us on WhatsApp (+91 93417 18066) or send an email (help.solita@gmail.com), we use the details you share solely to scope, propose, and deliver the requested service or product demo.',
      },
      {
        heading: 'External Product Sites',
        body: 'ZellonAI (zellonai.online) and VistaroAI (vistaroai.online) operate as dedicated web applications with their own account and data-handling policies displayed on their respective platforms.',
      },
      {
        heading: 'Your Data Requests',
        body: 'You may request access, correction, or deletion of past project inquiry emails at any time by writing to help.solita@gmail.com.',
      },
    ],
  },
  terms: {
    id: 'terms',
    title: 'Terms of Service',
    updatedLabel: 'Solita Solutions · Gaya, Bihar, India',
    intro:
      'By using this website or initiating a project inquiry with Solita Solutions, you agree to the practical terms outlined below.',
    sections: [
      {
        heading: 'No Binding Quote on Brief Generation',
        body: 'Briefs generated by the Scope Calculator summarize your interests to start an Audit conversation. Formal pricing, timelines, deliverables, and payment milestones are confirmed only in a written proposal signed by both parties.',
      },
      {
        heading: 'Client Deliverables & Ownership',
        body: 'For custom agency builds, deliverables, source handoff, and third-party account ownership are governed by the signed project agreement. Solita Solutions retains exclusive ownership of its proprietary software products, including ZellonAI, VistaroAI, and the Missed Call to SMS Android App.',
      },
      {
        heading: 'Third-Party Platforms',
        body: 'Automation workflows may connect to external services such as WhatsApp Business, Google Reviews, email providers, or Android carrier networks. Clients remain responsible for complying with the terms and acceptable-use policies of those platforms.',
      },
      {
        heading: 'Governing Jurisdiction',
        body: 'These terms are governed by the laws of India, with primary business operations based in Gaya, Bihar, India.',
      },
    ],
  },
  compliance: {
    id: 'compliance',
    title: 'Compliance & Security',
    updatedLabel: 'Operational Standards · Updated for Production',
    intro:
      'Solita Solutions builds practical automation with clear boundaries around consent, platform rules, and local data handling.',
    sections: [
      {
        heading: 'WhatsApp & SMS Consent Practices',
        body: 'We configure messaging automations around opt-in interactions—such as customer-initiated QR scans, website inquiry forms, or missed-call acknowledgments—along with rate limits and cooldown rules to prevent unwanted repeat messages.',
      },
      {
        heading: 'Android Native Utility Transparency',
        body: 'The Missed Call to SMS Android App runs locally on the business handset with zero external backend servers. Required permissions are limited to detecting unanswered inbound calls and sending the owner-configured SIM reply.',
      },
      {
        heading: 'Google Review & Feedback Integrity',
        body: 'ZellonAI helps local businesses collect structured customer feedback and respond quickly to operational issues in private triage while giving customers a friction-free path to share honest public feedback.',
      },
      {
        heading: 'Security Contact',
        body: 'To report a security issue, abuse concern, or compliance question regarding any Solita Solutions website or product, email help.solita@gmail.com with the subject line "Security / Compliance".',
      },
    ],
  },
};
