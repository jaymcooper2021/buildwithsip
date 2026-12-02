export interface Visual {
  src: string;
  alt: string;
}

export const imagery = {
  hero: { src: '/images/grid-overview.webp', alt: 'Aerial view of an electrical substation and transmission corridor' },
  advisors: { src: '/images/field-advisors.webp', alt: 'Utility project management professionals reviewing plans outside a substation' },
  distribution: { src: '/images/distribution-powerline.webp', alt: 'Bucket truck and overhead electrical distribution line' },
  transmission: { src: '/images/transmission-line.webp', alt: 'Steel transmission towers crossing a wooded corridor' },
  substations: { src: '/images/electrical-substation.webp', alt: 'Transformers, buswork and insulators inside an electrical substation' },
  streetlighting: { src: '/images/streetlighting.webp', alt: 'Streetlighting poles along a roadway at dusk' },
  specialty: { src: '/images/specialty-utility.webp', alt: 'Vacuum excavation truck staged on access mats in a utility corridor' },
} satisfies Record<string, Visual>;

export const services = [
  {
    slug: 'program-and-project-management', title: 'Program and Project Management',
    summary: 'Keep teams, decisions and milestones aligned from planning through closeout.',
    context: 'Utility construction programs often span multiple sites and teams. SIP helps owners and contractors establish a shared delivery plan, define responsibilities and track decisions that affect the schedule.',
    support: ['Program planning and multi-project coordination', 'Scope, stakeholder and resource planning', 'Risk tracking, performance reporting and closeout support'],
    outcome: 'A clearer view of commitments across projects and fewer gaps between planning, field coordination and turnover.',
    image: imagery.advisors, related: ['distribution', 'transmission'],
  },
  {
    slug: 'construction-management-and-oversight', title: 'Construction Management and Oversight',
    summary: 'Bring structure to readiness, sequencing and construction coordination.',
    context: 'SIP supports owners and construction organizations by helping coordinate work packages, confirm readiness and track contractor progress. Responsibility for installation, technical approvals and acceptance remains with the designated parties.',
    support: ['Construction readiness and sequencing reviews', 'Owner’s representative support and contractor coordination', 'Progress tracking, safety and quality coordination, and closeout support'],
    outcome: 'Earlier visibility into constraints and clearer handoffs across construction disciplines.',
    image: imagery.substations, related: ['substations', 'specialty-utility-construction'],
  },
  {
    slug: 'project-controls', title: 'Project Controls',
    summary: 'Connect cost, schedule, progress and change so teams can act earlier.',
    context: 'SIP helps teams agree on what they will measure and how they will report it. Bringing budgets, schedules and production data into a regular review gives leadership a clearer basis for decisions.',
    support: ['Schedule development, progress measurement and productivity analysis', 'Budget tracking, cost forecasting and estimate-at-completion review', 'Change tracking, risk reporting and management dashboards'],
    outcome: 'More consistent reporting and a better understanding of where project performance is moving away from plan.',
    image: imagery.transmission, related: ['transmission', 'substations'],
  },
  {
    slug: 'operational-consulting', title: 'Operational Consulting',
    summary: 'Improve the workflows and management routines that support field delivery.',
    context: 'SIP evaluates how work moves from estimating and planning through field execution and closeout. Recommendations are shaped around how contractor and owner teams manage resources, communicate and make decisions.',
    support: ['Operational assessments and workflow design', 'Resource planning and productivity reviews', 'Operating procedures, reporting routines and project management office support'],
    outcome: 'Clearer ownership and practical routines teams can use across jobs.',
    image: imagery.distribution, related: ['distribution', 'specialty-utility-construction'],
  },
  {
    slug: 'business-advisory-and-strategic-support', title: 'Business Advisory and Strategic Support',
    summary: 'Connect project performance to the decisions that shape the business.',
    context: 'SIP works with utility construction leadership on delivery strategy and business performance. That can include reviewing job margins and reporting, preparing for growth, or clarifying how the organization presents its capabilities in a bid.',
    support: ['Strategic planning, growth readiness and performance reviews', 'Management reporting and business process design', 'Proposal, bid and contract administration support'],
    outcome: 'Business decisions informed by job performance, resource needs and delivery capacity.',
    image: imagery.advisors, related: ['distribution', 'streetlighting'],
  },
];

export const sectors = [
  {
    slug: 'distribution', title: 'Distribution',
    summary: 'Management and controls for overhead and underground distribution programs.',
    context: 'Distribution work often spans many locations with changing priorities and access requirements. SIP helps utilities and contractors organize work packages, track production and coordinate schedules across modernization, replacement, hardening and expansion programs.',
    environments: [
      ['Overhead and underground networks', 'Pole replacement, reconductoring, underground distribution and system extensions.'],
      ['Modernization and resiliency', 'Asset replacement, storm hardening and programs aimed at improving system reliability.'],
    ],
    support: 'Program coordination, contractor progress reviews and controls that track cost, schedule and production across work packages.',
    image: imagery.distribution, related: ['program-and-project-management', 'operational-consulting'],
  },
  {
    slug: 'transmission', title: 'Transmission',
    summary: 'Delivery planning and oversight for line construction and improvement programs.',
    context: 'Transmission projects depend on how right-of-way access, outage windows, materials and contractor activities are sequenced. SIP helps teams track those dependencies and keep owners and contractors working from an agreed plan.',
    environments: [
      ['Line and structure programs', 'New lines, structure replacement, reconductoring and system expansion.'],
      ['Right-of-way coordination', 'Access, mobilization, material staging and coordination across work fronts.'],
    ],
    support: 'Execution planning, contractor coordination, schedule reviews, progress tracking and cost forecasting.',
    image: imagery.transmission, related: ['program-and-project-management', 'project-controls'],
  },
  {
    slug: 'substations', title: 'Substations',
    summary: 'Cross-discipline construction management and coordination for substation programs.',
    context: 'Substation projects bring together civil, electrical and protection and control work. SIP supports readiness, sequencing and communication across those disciplines, with particular attention to handoffs that can affect subsequent work.',
    environments: [
      ['Site and civil', 'Site preparation, grading, earthwork, drainage and access development.'],
      ['Below grade', 'Foundation, grounding, underground conduit and trenching work packages.'],
      ['Above grade', 'Structural steel, equipment supports, buswork and high-voltage equipment installation environments.'],
      ['Relay, protection and control', 'Interfaces with relay installation, control wiring, and test and commissioning schedules. Design, testing and commissioning remain with the designated technical teams.'],
    ],
    support: 'Readiness reviews, sequencing and change coordination, cost and schedule reporting, and closeout planning.',
    image: imagery.substations, related: ['construction-management-and-oversight', 'project-controls'],
  },
  {
    slug: 'streetlighting', title: 'Streetlighting',
    summary: 'Program coordination for municipal, utility and roadway lighting initiatives.',
    context: 'Lighting programs can involve many small work sites, shared road access and several parties responsible for approvals. SIP helps organize the work into manageable groups and establish a practical way to report progress.',
    environments: [
      ['New and replacement programs', 'Municipal and roadway lighting, system expansion and replacement initiatives.'],
      ['Modernization and maintenance programs', 'Lighting upgrades and recurring programs with dispersed locations and access constraints.'],
    ],
    support: 'Program planning, work-package sequencing, stakeholder coordination and performance reporting.',
    image: imagery.streetlighting, related: ['program-and-project-management', 'construction-management-and-oversight'],
  },
  {
    slug: 'specialty-utility-construction', title: 'Specialty Utility Construction',
    summary: 'Planning and coordination for the specialist work that enables utility construction.',
    context: 'A utility project can depend on whether access, traffic control and excavation support are ready when the prime contractor needs them. SIP helps teams define those interfaces and track the commitments made by specialty subcontractors.',
    environments: [
      ['Access and site logistics', 'Temporary access and matting, right-of-way access, staging and traffic control interfaces.'],
      ['Excavation support', 'Hydrovac, vacuum excavation and underground excavation work coordinated with specialty subcontractors.'],
    ],
    support: 'Readiness planning, subcontractor coordination, production and cost tracking, and oversight of agreed work packages.',
    image: imagery.specialty, related: ['construction-management-and-oversight', 'operational-consulting'],
  },
];
