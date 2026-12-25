// Career catalog data — Fields 1 to 8 (easy to edit independently of UI)
// Helper returns normalized role objects with beginner-to-advanced skills (technical + soft).
const role = (id, name, description, skills) => ({
  id,
  name,
  description,
  skills: skills.map((s) =>
    typeof s === 'string'
      ? { name: s, description: '' }
      : { name: s[0], description: s[1] || '' }
  ),
});

export const CAREERS_PART_A = [
  {
    id: 'it-cs',
    name: 'Information Technology and Computer Science',
    shortName: 'IT & Computing',
    icon: 'Code2',
    description: 'Software, data, networks, cybersecurity, and digital product engineering.',
    roles: [
      role(
        'web-developer',
        'Web developer',
        'Builds responsive websites, web apps, and APIs across frontend and backend stacks.',
        [
          ['HTML and CSS', 'Semantic markup, responsive layouts, flexbox, grid, and accessibility.'],
          ['JavaScript', 'ES6+, async/await, DOM fundamentals, and state handling.'],
          ['Git', 'Branching, pull requests, clear commits, and resolving merge conflicts.'],
          ['React', 'Components, hooks, routing, and accessible UI state patterns.'],
          ['Databases', 'SQL queries, schema design, indexes, and row-level security.'],
          ['REST APIs', 'Building, consuming, and securing HTTP APIs and JSON payloads.'],
          ['Deployment', 'Environment variables, CI builds, hosting, and monitoring basics.'],
          ['Technical communication', 'Explaining trade-offs, writing clear PRs, and collaborating with teams.'],
        ]
      ),
      role(
        'software-engineer',
        'Software Engineer',
        'Designs, tests, and maintains scalable software systems (CS/SE degree or strong portfolio typical).',
        [
          ['Programming fundamentals', 'Clean code, functions, OOP, and debugging workflows.'],
          ['Data structures and algorithms', 'Arrays, trees, graphs, hashing, and Big-O complexity.'],
          ['Git and collaboration', 'Feature branches, code reviews, and issue tracking.'],
          ['SQL and relational modelling', 'Normalization, transactions, and query optimization.'],
          ['Automated testing', 'Unit, integration, and end-to-end test design.'],
          ['System design basics', 'APIs, caching, queues, and maintainability patterns.'],
          ['Problem solving', 'Breaking ambiguous requirements into small deliverable steps.'],
        ]
      ),
      role(
        'mobile-app-developer',
        'Mobile App Developer',
        'Builds Android and iOS applications for consumer and enterprise teams.',
        [
          ['UI layouts for mobile', 'Responsive screens, safe areas, and touch-friendly controls.'],
          ['Dart/Flutter or Kotlin/Swift', 'Core language syntax and mobile widget lifecycles.'],
          ['State management', 'Managing forms, async loading, and offline caches cleanly.'],
          ['REST API integration', 'Authentication tokens, pagination, and error recovery.'],
          ['Local storage', 'SQLite, secure storage, and user preference persistence.'],
          ['App store deployment', 'Signing builds, release checklists, and crash monitoring.'],
          ['User empathy', 'Testing ergonomics on real devices and slow connections.'],
        ]
      ),
      role(
        'data-analyst',
        'Data analyst',
        'Cleans datasets and builds dashboards to guide business and operational decisions.',
        [
          ['Spreadsheets', 'Formulas, pivot tables, lookups, and clean data validation.'],
          ['SQL', 'Joins, aggregations, window functions, and query optimization.'],
          ['Statistics', 'Distributions, hypothesis testing, confidence intervals, and correlation.'],
          ['Python', 'Data cleaning and analysis with pandas and notebooks.'],
          ['Data visualisation', 'Clear chart selection, annotation, and storytelling with evidence.'],
          ['BI dashboards', 'Power BI or Tableau reporting with reliable KPI definitions.'],
          ['Stakeholder presentation', 'Summarizing findings clearly for non-technical managers.'],
        ]
      ),
      role(
        'data-scientist',
        'Data Scientist / ML Engineer',
        'Trains predictive models and deploys AI workflows (computing, math, or stats degree typical).',
        [
          ['Python and NumPy', 'Vectorized computation and reproducible Jupyter workflows.'],
          ['Probability and linear algebra', 'Vectors, matrices, Bayes rule, and estimation.'],
          ['SQL and data pipelines', 'Extracting and validating clean training datasets.'],
          ['Exploratory data analysis', 'Outliers, feature distributions, and leakage prevention.'],
          ['Machine learning fundamentals', 'Regression, classification, evaluation metrics, and cross-validation.'],
          ['Model deployment', 'Packaging inference APIs and monitoring drift in production.'],
          ['Ethical AI communication', 'Explaining model limits, bias risks, and business impact.'],
        ]
      ),
      role(
        'ui-ux-designer',
        'UI/UX designer',
        'Researches user needs and prototypes calm, accessible digital interfaces.',
        [
          ['Design principles', 'Hierarchy, contrast, alignment, spacing, and visual balance.'],
          ['Figma', 'Auto layout, components, variables, and clean design handoff.'],
          ['User research', 'Interviews, surveys, task analysis, and usability testing.'],
          ['Information architecture', 'Clear navigation, user flows, and wireframing.'],
          ['Prototyping', 'Interactive flows, micro-interactions, and testing before coding.'],
          ['Accessibility (WCAG)', 'Readable contrast, focus states, and inclusive patterns.'],
          ['Portfolio storytelling', 'Concise case studies showing problem, process, and outcomes.'],
        ]
      ),
      role(
        'network-engineer',
        'Network engineer',
        'Configures, monitors, and troubleshoots enterprise, campus, and ISP networks.',
        [
          ['TCP/IP', 'OSI model, packet flow, DNS, DHCP, and core protocols.'],
          ['Subnetting', 'CIDR notation, IPv4/IPv6 addressing, and VLSM planning.'],
          ['Routing and switching', 'VLANs, STP, static routes, OSPF, and switch configuration.'],
          ['Linux', 'Command line, networking tools, permissions, and service logs.'],
          ['Network troubleshooting', 'Wireshark, ping/traceroute, and systematic fault isolation.'],
          ['Security basics', 'Firewalls, ACLs, VPN fundamentals, and least-privilege access.'],
          ['Documentation', 'Maintaining clear network diagrams and change logs.'],
        ]
      ),
      role(
        'cybersecurity-analyst',
        'Cybersecurity Analyst',
        'Protects systems, monitors alerts, and conducts vulnerability checks.',
        [
          ['Networking fundamentals', 'Ports, protocols, proxies, and packet inspection.'],
          ['Linux and Windows administration', 'Permissions, processes, audit logs, and hardening.'],
          ['Security fundamentals', 'CIA triad, threat modelling, and OWASP Top 10 risks.'],
          ['SIEM and log monitoring', 'Triaging alerts and spotting suspicious patterns.'],
          ['Vulnerability assessment', 'Scanning tools, CVSS severity, and remediation tracking.'],
          ['Incident response basics', 'Containment, evidence capture, and post-incident reviews.'],
          ['Calm reporting', 'Writing clear risk briefs for engineers and leadership.'],
        ]
      ),
      role(
        'qa-engineer',
        'QA / Test Automation Engineer',
        'Protects software quality through structured manual and automated testing.',
        [
          ['Test case design', 'Boundary analysis, negative cases, and acceptance criteria.'],
          ['Bug reporting', 'Reproducible steps, screenshots, logs, and severity triage.'],
          ['API testing', 'Postman collections, status codes, and schema assertions.'],
          ['Web automation (Playwright/Cypress)', 'Reliable selectors, fixtures, and regression suites.'],
          ['Git and CI integration', 'Running automated checks on every pull request.'],
          ['Performance testing basics', 'Measuring response latency and load bottlenecks.'],
          ['Attention to detail', 'Spotting subtle edge cases before users hit them.'],
        ]
      ),
      role(
        'devops-cloud-engineer',
        'DevOps / Cloud Engineer',
        'Automates CI/CD pipelines, containers, and reliable cloud infrastructure.',
        [
          ['Linux command line', 'Shell scripting, systemd services, and SSH security.'],
          ['Git and CI/CD pipelines', 'Automated builds, tests, and safe rollbacks.'],
          ['Docker containers', 'Images, layers, compose files, and minimal builds.'],
          ['Cloud fundamentals', 'Compute, storage, IAM roles, and cost awareness (AWS/GCP/Azure).'],
          ['Infrastructure as Code', 'Declarative setups with Terraform or similar tools.'],
          ['Monitoring and logging', 'Health checks, dashboards, and incident alerts.'],
          ['Reliability mindset', 'Blameless postmortems and clear runbooks.'],
        ]
      ),
    ],
  },
  {
    id: 'engineering',
    name: 'Engineering and Technical',
    shortName: 'Engineering',
    icon: 'Wrench',
    description: 'Civil, mechanical, electrical, electronics, industrial, and technical disciplines.',
    roles: [
      role(
        'civil-engineer',
        'Civil Engineer',
        'Designs and supervises roads, buildings, and water works (BSc Eng degree; IESL charter for sign-off).',
        [
          ['Engineering mathematics', 'Statics, mechanics, and structural equilibrium.'],
          ['AutoCAD 2D drafting', 'Technical plans, sections, and detailing standards.'],
          ['Soil mechanics and surveying', 'Levelling, geotechnical tests, and site checks.'],
          ['Structural analysis basics', 'Loads, bending moments, and reinforced concrete principles.'],
          ['Construction materials', 'Concrete mix design, steel specs, and QA testing.'],
          ['Site safety and regulations', 'HSE compliance, method statements, and inspections.'],
          ['Project coordination', 'Working clearly with contractors, QS teams, and clients.'],
        ]
      ),
      role(
        'mechanical-engineer',
        'Mechanical Engineer',
        'Develops machinery, HVAC, and manufacturing systems (engineering degree; IESL pathway typical).',
        [
          ['Engineering drawing and CAD', 'SolidWorks/AutoCAD 3D modelling and GD&T tolerances.'],
          ['Thermodynamics and fluid mechanics', 'Heat transfer, pumps, and piping fundamentals.'],
          ['Strength of materials', 'Stress, strain, fatigue, and material selection.'],
          ['HVAC and building services', 'Load calculations and energy-efficient plant design.'],
          ['Maintenance planning', 'Preventive maintenance schedules and root-cause analysis.'],
          ['Costing and technical reporting', 'Preparing bills of materials and feasibility briefs.'],
          ['Team problem solving', 'Collaborating across electrical, civil, and factory teams.'],
        ]
      ),
      role(
        'electrical-engineer',
        'Electrical Engineer',
        'Designs power distribution, protection, and electrical systems (IESL charter pathway for sign-off).',
        [
          ['Circuit analysis', 'AC/DC networks, phasors, and power factor fundamentals.'],
          ['Power distribution', 'Transformers, switchgear, cable sizing, and earthing.'],
          ['Protection systems', 'Relays, breakers, and fault-current calculations.'],
          ['AutoCAD Electrical', 'Single-line diagrams, schematics, and panel layouts.'],
          ['Safety codes (IET/SLS)', 'Safe isolation, lock-out/tag-out, and compliance testing.'],
          ['Renewable energy basics', 'Solar PV sizing, inverters, and grid interconnection.'],
          ['Clear technical writing', 'Testing reports and commissioning documentation.'],
        ]
      ),
      role(
        'electronics-telecom-engineer',
        'Electronics & Telecom Engineer',
        'Works on embedded hardware, PCB design, and telecom network infrastructure.',
        [
          ['Analog and digital electronics', 'Transistors, op-amps, logic gates, and timing.'],
          ['Microcontrollers and C', 'Arduino, STM32/ESP32, interrupts, and serial buses.'],
          ['PCB design (KiCad)', 'Schematic capture, routing, and design rule checks.'],
          ['Signals and wireless basics', 'Modulation, antennas, RF link budgets, and fiber.'],
          ['Test equipment', 'Multimeter, oscilloscope, and logic analyzer debugging.'],
          ['Technical documentation', 'Datasheet reading, test plans, and revision logs.'],
        ]
      ),
      role(
        'industrial-engineer',
        'Industrial / Production Engineer',
        'Optimizes factory flow, lean manufacturing, and output quality (popular in Sri Lankan apparel/FMCG).',
        [
          ['Work study and time study', 'Method study, standard minute values, and line balancing.'],
          ['Lean and 5S', 'Waste reduction, value stream mapping, and continuous improvement.'],
          ['Spreadsheets and data analysis', 'Tracking OEE, downtime, and defect pareto charts.'],
          ['Operations planning', 'Capacity scheduling, WIP control, and bottleneck fixes.'],
          ['Quality tools', 'SPC charts, root-cause 5 Whys, and corrective actions.'],
          ['Shop-floor communication', 'Coaching supervisors and operators respectfully.'],
        ]
      ),
      role(
        'mechatronics-engineer',
        'Mechatronics / Robotics Engineer',
        'Integrates sensors, actuators, and PLCs for factory automation and robotics.',
        [
          ['Sensors and actuators', 'Encoders, relays, stepper/servo motors, and pneumatics.'],
          ['PLC programming', 'Ladder logic, I/O mapping, and HMI basics.'],
          ['Embedded C/Python', 'Control loops, serial comms, and prototyping.'],
          ['CAD mechanical integration', 'Mounts, enclosures, and motion clearances.'],
          ['Control systems basics', 'Feedback loops and PID tuning fundamentals.'],
          ['Fault-finding discipline', 'Systematic electrical and software troubleshooting.'],
        ]
      ),
      role(
        'chemical-process-engineer',
        'Chemical & Process Engineer',
        'Designs safe chemical, polymer, water, or FMCG production processes (degree typical).',
        [
          ['Mass and energy balances', 'Process flow diagrams and unit operation calculations.'],
          ['Fluid flow and heat transfer', 'Pumps, heat exchangers, and distillation basics.'],
          ['Process safety (HAZOP)', 'Risk identification, PPE, and chemical handling rules.'],
          ['Quality and lab testing', 'Titration, viscosity, pH, and batch consistency.'],
          ['Spreadsheets and simulation', 'Process tracking, yield analysis, and optimization.'],
          ['Shift leadership', 'Handover clarity and SOP compliance with operators.'],
        ]
      ),
      role(
        'quality-control-engineer',
        'Quality Control Engineer',
        'Implements ISO standards, inspections, and defect prevention in manufacturing.',
        [
          ['Sampling and inspection', 'AQL plans, measuring instruments, and calibration logs.'],
          ['ISO 9001 fundamentals', 'Document control, internal audits, and CAPA tracking.'],
          ['Statistical Process Control', 'Control charts, capability ratios, and trend spotting.'],
          ['Root-cause analysis', 'Fishbone diagrams, 5 Whys, and 8D reports.'],
          ['Excel reporting', 'Daily defect dashboards and supplier scorecards.'],
          ['Objective communication', 'Sharing audit findings constructively across departments.'],
        ]
      ),
      role(
        'biomedical-engineer',
        'Biomedical Engineer',
        'Maintains, calibrates, and supports hospital diagnostic and clinical equipment.',
        [
          ['Basic anatomy and physiology', 'Understanding how clinical devices interact with patients.'],
          ['Medical electronics', 'Sensors, patient monitors, power safety, and isolation.'],
          ['Preventive maintenance', 'Calibration logs, spares tracking, and service manuals.'],
          ['Biomedical safety standards', 'Electrical safety testing and infection control protocols.'],
          ['Troubleshooting', 'Hardware/software fault diagnosis under hospital pressure.'],
          ['Clinical communication', 'Training nurses and technicians clearly on device use.'],
        ]
      ),
      role(
        'cad-draughtsperson',
        'CAD / Technical Draughtsperson',
        'Produces accurate 2D/3D engineering drawings, shop plans, and as-built documentation.',
        [
          ['AutoCAD fundamentals', 'Layers, blocks, hatching, scaling, and plotting.'],
          ['Engineering drawing standards', 'Projections, dimensions, symbols, and title blocks.'],
          ['Reading structural/MEP plans', 'Coordinating drawings across disciplines.'],
          ['3D modelling (Revit/SolidWorks)', 'Basic components, sections, and sheet sets.'],
          ['Revision control', 'File naming, redline updates, and transmittal logs.'],
          ['Precision and focus', 'Double-checking tolerances and measurements before issue.'],
        ]
      ),
    ],
  },
  {
    id: 'management',
    name: 'Management and Business',
    shortName: 'Management',
    icon: 'Briefcase',
    description: 'General management, operations, strategy, product, and business analysis.',
    roles: [
      role(
        'management-trainee',
        'Management Trainee',
        'Rotates across departments in Sri Lankan conglomerates, banks, and multinationals.',
        [
          ['Business fundamentals', 'Finance, marketing, HR, and operations basics.'],
          ['Excel and data literacy', 'Pivot tables, charts, and executive KPI sheets.'],
          ['Structured problem solving', 'Diagnosing issues and recommending realistic options.'],
          ['Presentation skills', 'Concise slide decks and confident verbal delivery.'],
          ['Project coordination', 'Meeting deadlines, tracking actions, and follow-through.'],
          ['Stakeholder adaptability', 'Working smoothly with diverse teams and mentors.'],
          ['Commercial awareness', 'Understanding how Sri Lankan markets and costs affect margins.'],
        ]
      ),
      role(
        'business-analyst',
        'Business Analyst',
        'Translates stakeholder goals into clear requirements, workflows, and improvements.',
        [
          ['Requirements gathering', 'Interviews, workshops, and user-story writing.'],
          ['Process mapping (BPMN)', 'As-is vs to-be workflows and bottleneck spotting.'],
          ['Excel and SQL basics', 'Validating assumptions with real operational data.'],
          ['Wireframing basics', 'Low-fidelity mockups to align business and tech teams.'],
          ['Acceptance criteria & UAT', 'Helping verify delivered solutions match needs.'],
          ['Active listening', 'Surfacing unspoken constraints and aligning expectations.'],
        ]
      ),
      role(
        'operations-executive',
        'Operations Executive',
        'Manages daily service delivery, SOPs, vendor coordination, and operational KPIs.',
        [
          ['SOP documentation', 'Standardizing repeatable processes clearly.'],
          ['KPI tracking in Excel', 'Monitoring turnaround times, SLA compliance, and costs.'],
          ['Vendor management', 'Quotes, service quality reviews, and escalation handling.'],
          ['Capacity scheduling', 'Balancing staff rosters, workload, and peak demand.'],
          ['Continuous improvement', 'Eliminating manual delays and recurring errors.'],
          ['Calm decision making', 'Prioritizing urgent bottlenecks without losing quality.'],
        ]
      ),
      role(
        'project-coordinator',
        'Project Coordinator / Manager',
        'Plans timelines, budgets, risks, and cross-functional team deliverables.',
        [
          ['Scope and WBS planning', 'Breaking projects into milestones and clear deliverables.'],
          ['Scheduling tools', 'Gantt charts, Trello/Jira/Asana, and critical paths.'],
          ['Risk and issue tracking', 'RAID logs, mitigation plans, and escalation timing.'],
          ['Budget tracking', 'Forecasts vs actuals and change-request discipline.'],
          ['Meeting facilitation', 'Sharp agendas, decisions captured, and owner follow-up.'],
          ['Stakeholder updates', 'Clear weekly status reports highlighting blockers early.'],
        ]
      ),
      role(
        'strategy-analyst',
        'Strategy & Research Analyst',
        'Analyses markets, competitors, and growth opportunities for leadership teams.',
        [
          ['Secondary and market research', 'Credible sources, sizing, and benchmarking.'],
          ['Financial literacy', 'Reading P&L, balance sheet, and unit-economics drivers.'],
          ['Excel modelling', 'Scenario tables, sensitivity checks, and clean assumptions.'],
          ['Strategic frameworks', 'SWOT, Porter’s Five Forces, and value-chain mapping.'],
          ['Slide storytelling', 'Action titles, clean charts, and evidence-backed logic.'],
          ['Critical thinking', 'Testing hypotheses objectively rather than confirming bias.'],
        ]
      ),
      role(
        'product-manager',
        'Product Manager',
        'Guides product discovery, feature prioritization, and customer value delivery.',
        [
          ['User discovery', 'Interviews, feedback synthesis, and problem validation.'],
          ['Prioritization frameworks', 'Impact vs effort, RICE, and ruthless scope focus.'],
          ['Product metrics', 'Activation, retention, funnels, and cohort trends.'],
          ['PRD and user stories', 'Clear specs aligned with design and engineering.'],
          ['Go-to-market basics', 'Release notes, onboarding, and team readiness.'],
          ['Cross-functional empathy', 'Balancing customer needs, tech effort, and business goals.'],
        ]
      ),
      role(
        'entrepreneur-founder',
        'Entrepreneur / Startup Founder',
        'Builds, validates, and scales a new venture from early idea to sustainable revenue.',
        [
          ['Customer validation', 'Testing real pain points before investing heavily.'],
          ['Value proposition & pricing', 'Clear positioning and unit-margin math.'],
          ['Cash flow basics', 'Tracking runway, invoicing, and operating costs.'],
          ['Digital sales and marketing', 'Finding and converting first paying customers.'],
          ['Legal and registration basics', 'Business registration, tax, and simple contracts.'],
          ['Resilience and feedback', 'Adapting quickly when real-world data surprises you.'],
        ]
      ),
      role(
        'cx-executive',
        'Customer Experience (CX) Executive',
        'Tracks service quality, retention, and customer feedback loops across channels.',
        [
          ['Journey mapping', 'Spotting friction across onboarding, support, and renewal.'],
          ['CRM and ticketing tools', 'Categorizing issues and monitoring resolution SLAs.'],
          ['CSAT and NPS analysis', 'Turning survey scores and comments into actions.'],
          ['Service recovery', 'Empathy, clear ownership, and de-escalation skills.'],
          ['Written communication', 'Clear, warm responses across email and chat.'],
          ['Cross-team advocacy', 'Bringing recurring customer pain to product/ops teams.'],
        ]
      ),
      role(
        'management-consultant',
        'Management Consultant',
        'Diagnoses organizational problems and delivers structured client recommendations.',
        [
          ['Issue trees and MECE logic', 'Structuring messy problems cleanly from day one.'],
          ['Quantitative analysis', 'Excel hygiene, sanity checks, and triangulation.'],
          ['Interviewing stakeholders', 'Asking open questions and synthesizing themes.'],
          ['Executive slide decks', 'Logical narrative flow and clear charts.'],
          ['Change management basics', 'Making recommendations practical to adopt.'],
          ['Time management', 'Delivering high quality under tight client milestones.'],
        ]
      ),
    ],
  },
  {
    id: 'finance',
    name: 'Accounting, Finance and Banking',
    shortName: 'Finance & Banking',
    icon: 'Landmark',
    description: 'Accounting, audit, tax, banking, investment, and financial risk roles.',
    roles: [
      role(
        'audit-associate',
        'Audit Associate',
        'Executes statutory and internal audits (CA Sri Lanka / ACCA training pathway typical).',
        [
          ['Double-entry accounting', 'Debits, credits, journals, and trial balances.'],
          ['SLFRS / IFRS basics', 'Revenue, leases, inventory, and disclosure standards.'],
          ['Audit sampling and vouching', 'Testing transactions against source documents.'],
          ['Internal controls review', 'Evaluating segregation of duties and risk points.'],
          ['Excel efficiency', 'Lookups, pivot tables, and tidy working papers.'],
          ['Professional scepticism', 'Questioning anomalies politely and documenting evidence.'],
          ['Deadline discipline', 'Managing peak-season files accurately with teams.'],
        ]
      ),
      role(
        'financial-accountant',
        'Financial Accountant',
        'Prepares financial statements, reconciliations, and compliant statutory records.',
        [
          ['Accounting cycle & ledgers', 'Accruals, prepayments, depreciation, and month-end close.'],
          ['Bank and AP/AR reconciliations', 'Resolving timing differences cleanly.'],
          ['Accounting software', 'QuickBooks, Xero, Sage, or ERP modules (SAP/Oracle).'],
          ['Financial statement prep', 'Income statement, balance sheet, and cash flows.'],
          ['Tax and statutory awareness', 'VAT, WHT, EPF/ETF, and filing calendars.'],
          ['Accuracy and ethics', 'Maintaining honest, audit-ready records consistently.'],
        ]
      ),
      role(
        'management-accountant',
        'Management Accountant',
        'Builds budgets, forecasts, and variance analysis (CIMA / CA Sri Lanka pathway typical).',
        [
          ['Cost accounting', 'Fixed/variable costs, absorption vs marginal costing.'],
          ['Budgeting and forecasting', 'Rolling forecasts and departmental assumptions.'],
          ['Variance analysis', 'Price, volume, and mix drivers explained clearly.'],
          ['Excel modelling', 'Dynamic schedules, dashboards, and sensitivity tables.'],
          ['KPI reporting', 'Margin, working capital, and break-even metrics.'],
          ['Business partnering', 'Helping managers make cost-smart operational choices.'],
        ]
      ),
      role(
        'tax-executive',
        'Tax Executive',
        'Handles corporate/personal tax computations and Inland Revenue compliance.',
        [
          ['Core accounting literacy', 'Reconciling accounting profit to taxable income.'],
          ['Sri Lankan tax basics', 'Income tax, VAT, SSCL, and withholding tax rules.'],
          ['RAMIS & filing deadlines', 'Preparing schedules and maintaining compliance calendars.'],
          ['Supporting documentation', 'Organizing invoices, receipts, and correspondence.'],
          ['Tax research habits', 'Reading Inland Revenue circulars and updates carefully.'],
          ['Confidentiality', 'Handling sensitive financial records responsibly.'],
        ]
      ),
      role(
        'banking-executive',
        'Banking Executive (Retail & Corporate)',
        'Supports branch operations, customer onboarding, and financial product advisory.',
        [
          ['Retail & corporate banking products', 'Accounts, deposits, loans, cards, and trade basics.'],
          ['KYC and AML compliance', 'Customer due diligence and transaction monitoring.'],
          ['Digital banking literacy', 'Assisting customers with mobile/online channels safely.'],
          ['Customer service & ethics', 'Trustworthy, patient advisory under busy queues.'],
          ['Basic financial analysis', 'Understanding borrower income and repayment capacity.'],
          ['Clear communication', 'Explaining fees, rates, and terms transparently.'],
        ]
      ),
      role(
        'credit-analyst',
        'Credit Analyst',
        'Assesses borrower risk, cash flows, and loan covenants for banks and finance firms.',
        [
          ['Financial statement analysis', 'Liquidity, leverage, profitability, and coverage ratios.'],
          ['Cash flow forecasting', 'DSCR calculations and stress-testing downturns.'],
          ['Industry & macro risk', 'Understanding sector cycles and collateral values.'],
          ['Credit memo writing', 'Clear, balanced risk recommendations and mitigants.'],
          ['Excel spreading', 'Standardizing historical financials accurately.'],
          ['Judgement and integrity', 'Escalating red flags objectively despite sales pressure.'],
        ]
      ),
      role(
        'investment-analyst',
        'Investment / Equity Research Analyst',
        'Values listed companies (e.g., CSE) and prepares research notes (CFA helpful).',
        [
          ['Financial accounting depth', 'Normalizing earnings and reading footnotes closely.'],
          ['Valuation methods', 'DCF, P/E, EV/EBITDA, and dividend discount models.'],
          ['Macro & sector analysis', 'Interest rates, inflation, FX, and competitive moats.'],
          ['Excel financial modelling', 'Integrated three-statement forecasts.'],
          ['Research writing', 'Concise investment theses with clear bull/bear risks.'],
          ['Independent thinking', 'Staying disciplined against market hype.'],
        ]
      ),
      role(
        'treasury-forex-executive',
        'Treasury & Forex Executive',
        'Manages cash liquidity, bank funding, and foreign-exchange exposure.',
        [
          ['Cash flow forecasting', 'Daily liquidity tracking and surplus placement.'],
          ['FX market basics', 'Spot, forward contracts, and currency risk hedging.'],
          ['Interest-rate instruments', 'T-bills, bonds, repo, and fixed deposit yields.'],
          ['Bank relationship management', 'Comparing quotes, covenants, and trade lines.'],
          ['Excel and reporting', 'Daily exposure sheets and treasury dashboards.'],
          ['Risk discipline', 'Following board policy limits strictly.'],
        ]
      ),
      role(
        'insurance-underwriter',
        'Insurance Underwriter / Claims Executive',
        'Prices policy risk and investigates claims fairly (IIISL qualification helpful).',
        [
          ['Insurance principles', 'Insurable interest, indemnity, and utmost good faith.'],
          ['Policy wording analysis', 'Exclusions, deductibles, and endorsement terms.'],
          ['Risk evaluation', 'Assessing motor, medical, fire, or marine exposures.'],
          ['Claims verification', 'Evidence checks, loss adjusters, and fraud awareness.'],
          ['Excel tracking', 'Loss ratios, turnaround SLAs, and renewal logs.'],
          ['Empathetic fairness', 'Communicating decisions calmly to stressed claimants.'],
        ]
      ),
      role(
        'microfinance-officer',
        'Microfinance / Development Finance Officer',
        'Supports SME and community lending, financial literacy, and portfolio recovery.',
        [
          ['Small-business cash assessment', 'Estimating informal income and seasonal cash flow.'],
          ['Field due diligence', 'Community visits and verifying business needs.'],
          ['Responsible lending ethics', 'Preventing over-indebtedness and hidden charges.'],
          ['Portfolio monitoring', 'Tracking arrears, PAR ratios, and follow-up visits.'],
          ['Record keeping', 'Accurate borrower files and repayment schedules.'],
          ['Community communication', 'Building trust in Sinhala, Tamil, or English.'],
        ]
      ),
    ],
  },
  {
    id: 'marketing',
    name: 'Marketing and Sales',
    shortName: 'Marketing & Sales',
    icon: 'Megaphone',
    description: 'Digital marketing, brand management, sales, PR, and market research.',
    roles: [
      role(
        'digital-marketing-executive',
        'Digital Marketing Executive',
        'Runs SEO, paid social, search ads, and web analytics campaigns.',
        [
          ['Marketing funnel basics', 'Awareness, consideration, conversion, and retention.'],
          ['SEO fundamentals', 'Keyword research, on-page structure, and search intent.'],
          ['Meta & Google Ads', 'Campaign setup, targeting, budgets, and A/B tests.'],
          ['Google Analytics (GA4)', 'Traffic sources, events, and conversion tracking.'],
          ['Email & landing-page copy', 'Clear CTAs and mobile-first conversion checks.'],
          ['Performance reporting', 'Explaining CPA, ROAS, and next actions plainly.'],
        ]
      ),
      role(
        'social-media-strategist',
        'Social Media & Content Strategist',
        'Plans editorial calendars, copy, and short-form video growth across platforms.',
        [
          ['Audience personas', 'Understanding tone, interests, and platform habits.'],
          ['Content planning', 'Monthly pillars, calendars, and seasonal campaigns.'],
          ['Short-form storytelling', 'Hooks, pacing, captions, and visual consistency.'],
          ['Community management', 'Replying warmly and moderating feedback calmly.'],
          ['Canva / basic editing', 'Rapid, brand-safe graphics and reels.'],
          ['Social analytics', 'Measuring reach, saves, shares, and engagement rate.'],
        ]
      ),
      role(
        'brand-executive',
        'Brand Executive',
        'Shapes positioning, product launches, and market share (key in SL FMCG & telco).',
        [
          ['Brand positioning', 'Target segment, point of difference, and voice.'],
          ['Consumer insight basics', 'Reading surveys, focus groups, and sales trends.'],
          ['Campaign brief writing', 'Clear objectives, mandatories, and KPIs for agencies.'],
          ['Budget & media tracking', 'Managing spends, timelines, and vendor deliverables.'],
          ['Trade and launch activation', 'Coordinating sales kits, POSM, and events.'],
          ['Presentation skills', 'Pitching annual brand plans confidently.'],
        ]
      ),
      role(
        'sales-executive',
        'Sales Executive / Territory Manager',
        'Drives revenue targets, field visits, and distributor relationships.',
        [
          ['Product knowledge', 'Translating features into customer benefits honestly.'],
          ['Prospecting and pipeline', 'Tracking leads, calls, and follow-ups in CRM/Excel.'],
          ['Negotiation fundamentals', 'Handling price objections while protecting margin.'],
          ['Territory route planning', 'Maximizing outlet coverage and stock availability.'],
          ['Reporting & forecasting', 'Accurate weekly sales commitments vs targets.'],
          ['Resilience and rapport', 'Building long-term trust with retailers and buyers.'],
        ]
      ),
      role(
        'key-account-manager',
        'Key Account Manager',
        'Grows long-term B2B client accounts, satisfaction, and renewals.',
        [
          ['Consultative discovery', 'Understanding client business goals and bottlenecks.'],
          ['Account planning', 'Quarterly business reviews (QBRs) and expansion maps.'],
          ['Contract and SLA management', 'Monitoring delivery promises and renewal dates.'],
          ['Cross-team coordination', 'Aligning delivery, support, and billing smoothly.'],
          ['Commercial calculation', 'Pricing, discounts, and account profitability.'],
          ['Relationship leadership', 'Earning trusted-advisor credibility over time.'],
        ]
      ),
      role(
        'market-research-analyst',
        'Market Research Analyst',
        'Designs surveys, interviews, and insight reports to guide business choices.',
        [
          ['Research design', 'Qualitative vs quantitative methods and sample bias.'],
          ['Questionnaire drafting', 'Clear, neutral questions without leading phrasing.'],
          ['Survey tools & Excel', 'Google Forms, Qualtrics, cleaning, and cross-tabs.'],
          ['Basic statistics', 'Confidence margins, averages, and significance checks.'],
          ['Data visualisation', 'Clear charts highlighting key contrasts.'],
          ['Insight synthesis', 'Turning raw findings into crisp recommendations.'],
        ]
      ),
      role(
        'ecommerce-marketer',
        'E-commerce & Performance Marketer',
        'Optimizes online storefronts, conversion funnels, and paid acquisition ROAS.',
        [
          ['Product listing optimization', 'Clear titles, specs, photography, and reviews.'],
          ['Funnel & CRO basics', 'Diagnosing cart drop-off, checkout friction, and speed.'],
          ['Paid acquisition metrics', 'CAC, LTV, AOV, and contribution margin math.'],
          ['Retention flows', 'Email/WhatsApp reminders, bundles, and repeat offers.'],
          ['Inventory-promo coordination', 'Matching ad pushes to real stock levels.'],
          ['Experimentation mindset', 'Running structured weekly tests and documenting wins.'],
        ]
      ),
      role(
        'pr-communications-officer',
        'PR & Corporate Communications Officer',
        'Manages media relations, press releases, internal comms, and crisis messaging.',
        [
          ['Press release writing', 'Inverted-pyramid structure, quotes, and fact accuracy.'],
          ['Media list management', 'Building respectful relationships with journalists.'],
          ['Brand tone and editing', 'Keeping executive messaging consistent and clear.'],
          ['Crisis communication basics', 'Calm, transparent holding statements and escalation.'],
          ['Event & launch coordination', 'Briefings, run-of-show, and stakeholder coverage.'],
          ['Reputation monitoring', 'Tracking coverage sentiment and summarizing impact.'],
        ]
      ),
      role(
        'business-development-exec',
        'Business Development Executive',
        'Generates qualified B2B leads, tailored proposals, and strategic partnerships.',
        [
          ['Market & lead research', 'Identifying ideal client profiles and decision-makers.'],
          ['Outreach writing', 'Short, personalized emails and LinkedIn messages.'],
          ['Discovery call skills', 'Qualifying budget, need, timeline, and fit.'],
          ['Proposal drafting', 'Clear scope, value, timeline, and pricing structure.'],
          ['CRM discipline', 'Logging notes, next steps, and pipeline stages.'],
          ['Collaboration with delivery', 'Ensuring promises match what teams can deliver.'],
        ]
      ),
    ],
  },
  {
    id: 'hr',
    name: 'Human Resources',
    shortName: 'Human Resources',
    icon: 'Users',
    description: 'Talent acquisition, HR operations, L&D, payroll, and people analytics.',
    roles: [
      role(
        'hr-executive',
        'HR Executive / Generalist',
        'Handles daily HR operations, onboarding, policies, and employee support.',
        [
          ['HR lifecycle fundamentals', 'Hiring, onboarding, confirmation, and offboarding.'],
          ['Sri Lankan labour law basics', 'Shop & Office Act, leave, contracts, and notices.'],
          ['HR documentation', 'Offer letters, personal files, and audit readiness.'],
          ['HRIS & Excel tracking', 'Attendance, headcount, and turnover summaries.'],
          ['Policy communication', 'Explaining rules clearly and consistently.'],
          ['Confidentiality and empathy', 'Handling sensitive staff matters with discretion.'],
        ]
      ),
      role(
        'talent-acquisition',
        'Talent Acquisition / Recruitment Specialist',
        'Sources, screens, and interviews candidates while keeping hiring fair and timely.',
        [
          ['Job descriptions', 'Clear role outcomes and inclusive must-have criteria.'],
          ['Sourcing channels', 'LinkedIn, job boards, referrals, and campus drives.'],
          ['Structured interviewing', 'Behavioural questions and consistent scoring rubrics.'],
          ['ATS & pipeline tracking', 'Time-to-hire, offer acceptance, and follow-ups.'],
          ['Candidate experience', 'Respectful updates and clear expectation setting.'],
          ['Hiring-manager alignment', 'Calibrating role requirements before screening.'],
        ]
      ),
      role(
        'ld-coordinator',
        'Learning & Development (L&D) Coordinator',
        'Designs training programs, workshops, and workplace skill progression.',
        [
          ['Training needs analysis', 'Spotting skill gaps via surveys and performance data.'],
          ['Workshop design basics', 'Clear learning objectives and interactive exercises.'],
          ['LMS administration', 'Enrolling staff, tracking completions, and calendars.'],
          ['Vendor & trainer coordination', 'Logistics, materials, and budget tracking.'],
          ['Training evaluation', 'Feedback sheets and measuring on-the-job impact.'],
          ['Facilitation clarity', 'Guiding groups warmly and keeping discussions focused.'],
        ]
      ),
      role(
        'payroll-compensation',
        'Payroll & Compensation Executive',
        'Manages accurate monthly salaries, EPF/ETF compliance, and benefit administration.',
        [
          ['Payroll math and Excel', 'Overtime, allowances, deductions, and reconciliations.'],
          ['Statutory compliance', 'EPF, ETF, APIT tax, and timely remittances.'],
          ['Payroll software / HRIS', 'Cut-off schedules, exception checks, and bank files.'],
          ['Benchmarking basics', 'Job grading and salary-band comparisons.'],
          ['Audit-ready records', 'Reconciling payroll totals with Finance monthly.'],
          ['Extreme accuracy & privacy', 'Protecting sensitive salary data without exception.'],
        ]
      ),
      role(
        'employee-relations',
        'Employee Relations Officer',
        'Handles grievances, workplace culture, discipline, and labour law compliance.',
        [
          ['Labour legislation', 'Disciplinary procedures, inquiries, and termination rules.'],
          ['Conflict mediation', 'Neutral listening and practical de-escalation.'],
          ['Case documentation', 'Objective timelines, evidence, and signed minutes.'],
          ['Policy drafting', 'Clear anti-harassment, grievance, and ethics guidelines.'],
          ['Manager coaching', 'Helping supervisors give fair, constructive feedback.'],
          ['Trust and fairness', 'Applying standards evenly across all levels.'],
        ]
      ),
      role(
        'people-analytics',
        'HRIS / People Analytics Specialist',
        'Maintains HR systems and turns workforce data into clear planning insights.',
        [
          ['Data hygiene & HRIS config', 'Standard fields, permissions, and audit checks.'],
          ['Excel & SQL basics', 'Joining attendance, headcount, and attrition data.'],
          ['Core HR metrics', 'Turnover, absenteeism, time-to-fill, and span of control.'],
          ['Dashboarding (Power BI)', 'Visualizing workforce trends cleanly for leadership.'],
          ['Data privacy ethics', 'Anonymizing reports and protecting employee records.'],
          ['Storytelling with data', 'Explaining what drives retention or hiring delays.'],
        ]
      ),
      role(
        'performance-management',
        'Performance Management Specialist',
        'Supports KPI goal setting, appraisals, and career progression frameworks.',
        [
          ['KPI & OKR frameworks', 'SMART metrics aligned to team and company goals.'],
          ['Appraisal cycle coordination', 'Calendars, templates, and calibration sessions.'],
          ['Competency mapping', 'Clear skill expectations across job levels.'],
          ['Manager feedback training', 'Turning reviews into supportive coaching conversations.'],
          ['Excel / HRIS reporting', 'Completion tracking and rating-distribution checks.'],
          ['Fairness and transparency', 'Reducing bias in evaluations and promotion decisions.'],
        ]
      ),
      role(
        'industrial-relations',
        'Industrial Relations Officer',
        'Partners with factory teams, unions, and safety committees on smooth operations.',
        [
          ['Industrial & factory labour laws', 'Working hours, overtime, safety, and collective agreements.'],
          ['Shop-floor presence', 'Listening proactively to operator concerns.'],
          ['Negotiation basics', 'Balancing workforce wellbeing with business viability.'],
          ['Welfare & safety committees', 'Coordinating transport, meals, and HSE compliance.'],
          ['Record accuracy', 'Logging agreements, memos, and dispute resolutions.'],
          ['Bilingual communication', 'Connecting respectfully in Sinhala, Tamil, and English.'],
        ]
      ),
      role(
        'od-coordinator',
        'Organizational Development Coordinator',
        'Drives engagement surveys, culture initiatives, and team change projects.',
        [
          ['Engagement survey design', 'Anonymous feedback loops and action tracking.'],
          ['Change management basics', 'Stakeholder mapping and rollout communications.'],
          ['Workshop facilitation', 'Running team retrospectives and alignment sessions.'],
          ['Internal communications', 'Clear newsletters, town halls, and intranet updates.'],
          ['Project tracking', 'Milestones, owners, and adoption measurement.'],
          ['Emotional intelligence', 'Noticing team morale shifts during transitions.'],
        ]
      ),
    ],
  },
  {
    id: 'design-media',
    name: 'Design, Media and Communication',
    shortName: 'Design & Media',
    icon: 'Palette',
    description: 'Graphic design, video, journalism, copywriting, broadcast, and creative production.',
    roles: [
      role(
        'graphic-designer',
        'Graphic Designer',
        'Creates brand identities, social graphics, print layouts, and campaign visuals.',
        [
          ['Design fundamentals', 'Typography, hierarchy, alignment, color, and balance.'],
          ['Adobe Illustrator / Photoshop', 'Vectors, masking, compositing, and print prep.'],
          ['Layout and grid systems', 'Brochures, posters, and readable multi-page spreads.'],
          ['Brand consistency', 'Following logo rules, palettes, and type scales.'],
          ['Export & print specs', 'CMYK, bleed, DPI, SVG, and optimized web assets.'],
          ['Receiving feedback', 'Iterating calmly on client and creative direction.'],
        ]
      ),
      role(
        'video-editor',
        'Video Editor & Motion Designer',
        'Edits stories, reels, ads, and animated explainers for brands and media.',
        [
          ['Editing fundamentals', 'Story pacing, cuts, rhythm, and narrative arc.'],
          ['Premiere Pro / DaVinci Resolve', 'Timelines, proxies, multicam, and clean exports.'],
          ['Audio mixing basics', 'Noise cleanup, music levels, and clear voiceover.'],
          ['Color grading basics', 'Matching shots and maintaining balanced skin tones.'],
          ['Motion graphics (After Effects)', 'Lower thirds, kinetic text, and smooth easing.'],
          ['File organization', 'Tidy project bins, naming, and backup discipline.'],
        ]
      ),
      role(
        'ui-product-designer',
        'UI / Product Designer',
        'Crafts web and mobile interfaces, flows, and reusable design systems.',
        [
          ['Interaction design basics', 'Clear states, affordances, and low cognitive load.'],
          ['Figma components & variables', 'Reusable systems, auto layout, and responsive frames.'],
          ['User flows and wireframing', 'Mapping edge cases, empty states, and errors.'],
          ['Accessibility standards', 'Contrast, focus order, and scalable typography.'],
          ['Developer handoff', 'Specs, tokens, spacing scales, and QA reviews.'],
          ['Design critique skills', 'Explaining rationale tied to user goals.'],
        ]
      ),
      role(
        'journalist',
        'Journalist / News Reporter',
        'Researches, verifies, and writes accurate news features for print, web, or broadcast.',
        [
          ['News writing structure', 'Strong leads, inverted pyramid, and concise language.'],
          ['Fact-checking and verification', 'Cross-checking sources, data, and media authenticity.'],
          ['Interviewing techniques', 'Open questions, active listening, and fair attribution.'],
          ['Media law and ethics', 'Defamation awareness, privacy, and right of reply.'],
          ['Digital publishing & SEO', 'Clear headlines, multimedia embeds, and fast updates.'],
          ['Deadline composure', 'Filing clean copy accurately under breaking news pace.'],
        ]
      ),
      role(
        'copywriter',
        'Copywriter / Content Writer',
        'Writes persuasive ad copy, web pages, blogs, and clear editorial content.',
        [
          ['Writing clarity & grammar', 'Editing ruthlessly for simple, readable sentences.'],
          ['Audience & voice matching', 'Adapting tone cleanly across brands and channels.'],
          ['Copywriting frameworks', 'AIDA, PAS, benefits-over-features, and strong CTAs.'],
          ['Research & accuracy', 'Gathering credible examples and avoiding plagiarism.'],
          ['SEO writing basics', 'Search intent, structure, and natural keywords.'],
          ['Creative iteration', 'Pitching multiple headline angles cleanly.'],
        ]
      ),
      role(
        'broadcast-producer',
        'Broadcast / Radio & TV Producer',
        'Coordinates scripts, guests, schedules, and studio or field production.',
        [
          ['Segment scripting', 'Timing cues, intros, questions, and clear wrap-ups.'],
          ['Pre-production logistics', 'Booking guests, locations, crews, and permits.'],
          ['Live control awareness', 'Staying calm during live timing changes or glitches.'],
          ['Audio/video literacy', 'Framing, mic checks, and basic edit notes.'],
          ['Editorial judgement', 'Balancing audience interest with fairness and accuracy.'],
          ['Team coordination', 'Directing presenters, camera, and sound calmly.'],
        ]
      ),
      role(
        'photographer-videographer',
        'Photographer / Videographer',
        'Captures commercial, editorial, product, and event visual assets.',
        [
          ['Camera exposure triangle', 'Aperture, shutter speed, ISO, and white balance.'],
          ['Composition and lighting', 'Framing, natural light, reflectors, and basic strobes.'],
          ['Audio capture basics', 'Lavalier/shotgun mics and clean room sound.'],
          ['Culling and editing', 'Lightroom/Resolve consistency and batch delivery.'],
          ['Client brief & shot lists', 'Planning must-have frames before arriving on set.'],
          ['On-set professionalism', 'Punctuality, gear backup, and putting subjects at ease.'],
        ]
      ),
      role(
        'social-creative-producer',
        'Social Media Creative Producer',
        'Plans and produces fast, trend-aware visual content for digital campaigns.',
        [
          ['Concept brainstorming', 'Turning product messages into scroll-stopping hooks.'],
          ['Mobile shooting & lighting', 'Crisp vertical video with clean audio.'],
          ['Fast editing (CapCut/Premiere)', 'Pacing, subtitles, and platform safe zones.'],
          ['Basic graphic design', 'Templates, thumbnails, and cohesive feed aesthetics.'],
          ['Performance reading', 'Learning from watch time, retention drops, and shares.'],
          ['Speed & quality balance', 'Meeting tight campaign turnarounds reliably.'],
        ]
      ),
      role(
        '3d-animation-artist',
        '3D / Animation Artist',
        'Models, textures, and animates assets for advertising, media, or games.',
        [
          ['3D modelling basics', 'Clean topology, proportions, and silhouette clarity.'],
          ['Blender / Maya fundamentals', 'UV unwrapping, shaders, and scene organization.'],
          ['Lighting and rendering', 'Three-point lighting, mood, and efficient renders.'],
          ['Animation principles', 'Timing, spacing, easing, and anticipation.'],
          ['Compositing basics', 'Combining render passes smoothly with sound.'],
          ['Showreel curation', 'Presenting strongest finished shots concisely.'],
        ]
      ),
    ],
  },
  {
    id: 'health',
    name: 'Health and Medical Sciences',
    shortName: 'Health & Medical',
    icon: 'Stethoscope',
    description: 'Clinical medicine, nursing, pharmacy, diagnostics, therapy, and public health.',
    roles: [
      role(
        'medical-officer',
        'Medical Officer / Intern Doctor',
        'Provides clinical patient care (MBBS degree + SLMC registration required).',
        [
          ['History taking & examination', 'Structured clinical assessment and red-flag recognition.'],
          ['Core pathology & pharmacology', 'Disease mechanisms and safe drug dosing.'],
          ['Diagnostic interpretation', 'Labs, ECGs, and foundational imaging review.'],
          ['Emergency & ward protocols', 'Stabilization, handovers, and escalation pathways.'],
          ['Infection control', 'Hand hygiene, aseptic technique, and PPE discipline.'],
          ['Medical documentation', 'Clear, accurate clinical notes and discharge summaries.'],
          ['Empathetic communication', 'Explaining diagnoses and care plans kindly to families.'],
        ]
      ),
      role(
        'registered-nurse',
        'Registered Nurse',
        'Delivers bedside care, monitoring, and patient education (SLNC registration required).',
        [
          ['Vital signs & early warning', 'Accurate observation and timely escalation.'],
          ['Medication safety', 'Right patient, drug, dose, route, time, and documentation.'],
          ['Aseptic & wound care', 'Dressing protocols, cannulation basics, and infection prevention.'],
          ['Nursing care planning', 'Prioritizing multiple patients safely during shifts.'],
          ['Clinical handover (SBAR)', 'Concise, structured updates between shifts.'],
          ['Patient empathy & resilience', 'Supporting anxious patients and families calmly.'],
        ]
      ),
      role(
        'pharmacist',
        'Pharmacist',
        'Dispenses medicines and advises safe usage (BPharm/qualified diploma + SLMC licence required).',
        [
          ['Pharmacology & therapeutics', 'Mechanisms, indications, and contraindications.'],
          ['Prescription checking', 'Spotting dosing errors, interactions, and duplications.'],
          ['Dispensing & compounding', 'Accurate labelling, storage, and cold-chain control.'],
          ['Inventory & regulatory control', 'Expiry tracking, narcotics logs, and NMRA guidelines.'],
          ['Patient counselling', 'Clear advice on timing, side effects, and adherence.'],
          ['Interprofessional communication', 'Clarifying prescriptions respectfully with doctors.'],
        ]
      ),
      role(
        'mlt',
        'Medical Laboratory Technologist (MLT)',
        'Performs clinical diagnostic lab testing and quality checks (SLMC registration required).',
        [
          ['Sample handling & biosafety', 'Correct collection, labelling, and biohazard protocols.'],
          ['Haematology & biochemistry', 'Core assays, microscopy, and analyser operation.'],
          ['Microbiology basics', 'Culture, staining, and antibiotic sensitivity procedures.'],
          ['Lab quality control (QC)', 'Calibration, control charts, and error investigation.'],
          ['LIS documentation', 'Accurate, confidential result entry and audit logs.'],
          ['Precision under pressure', 'Maintaining zero-mix-up accuracy during high volume.'],
        ]
      ),
      role(
        'physiotherapist',
        'Physiotherapist',
        'Designs movement and rehabilitation therapy plans (degree/diploma + SLMC registration required).',
        [
          ['Functional anatomy & kinesiology', 'Joint mechanics, muscles, and movement patterns.'],
          ['Patient assessment', 'Range of motion, strength testing, and pain history.'],
          ['Exercise prescription', 'Progressive, safe rehab programs tailored to goals.'],
          ['Manual & electrotherapy basics', 'Evidence-based modalities and contraindications.'],
          ['Clinical notes & outcome tracking', 'Recording measurable mobility gains.'],
          ['Patient motivation', 'Coaching home exercises with clarity and empathy.'],
        ]
      ),
      role(
        'dental-surgeon',
        'Dental Surgeon',
        'Diagnoses and treats oral health conditions (BDS degree + SLMC registration required).',
        [
          ['Oral anatomy & diagnosis', 'Clinical charting, caries detection, and radiographs.'],
          ['Cross-infection control', 'Sterilization cycles, sharps safety, and barrier protection.'],
          ['Restorative & preventive care', 'Scaling, fillings, and patient hygiene instruction.'],
          ['Local anaesthesia & pharmacology', 'Safe dosing, medical history checks, and emergencies.'],
          ['Patient records & consent', 'Accurate charting and clear treatment options.'],
          ['Calm chairside manner', 'Helping nervous patients feel safe and informed.'],
        ]
      ),
      role(
        'radiographer',
        'Radiographer',
        'Operates diagnostic X-ray, CT, and MRI imaging systems (SLMC registration required).',
        [
          ['Radiation physics & safety', 'ALARA principles, shielding, and dose monitoring.'],
          ['Radiographic positioning', 'Clear diagnostic views while prioritizing comfort.'],
          ['Cross-sectional anatomy', 'Recognizing normal vs urgent findings for escalation.'],
          ['Imaging equipment QA', 'Daily checks, artefact spotting, and fault reporting.'],
          ['PACS & patient ID verification', 'Double-checking identity and clinical requests.'],
          ['Clear instructions', 'Helping patients stay still and calm during scans.'],
        ]
      ),
      role(
        'nutritionist',
        'Nutritionist / Dietitian',
        'Guides clinical and community nutrition planning (relevant health/nutrition degree required).',
        [
          ['Macronutrients & biochemistry', 'Energy balance, deficiencies, and metabolic needs.'],
          ['Dietary assessment', '24-hour recalls, food diaries, and anthropometry.'],
          ['Therapeutic meal planning', 'Diabetes, renal, maternal, and child nutrition basics.'],
          ['Local food composition', 'Adapting practical plans to Sri Lankan meals and budgets.'],
          ['Behaviour-change coaching', 'Setting realistic, non-judgmental habits with clients.'],
          ['Evidence literacy', 'Evaluating nutrition claims against peer-reviewed research.'],
        ]
      ),
      role(
        'public-health-officer',
        'Public Health Inspector / Officer',
        'Leads disease prevention, sanitation, food hygiene, and community health programs.',
        [
          ['Epidemiology basics', 'Outbreak tracking, incidence, and vector control.'],
          ['Environmental & food hygiene', 'Water safety, waste management, and inspections.'],
          ['Health promotion', 'Designing clear awareness sessions for local communities.'],
          ['Public health legislation', 'Inspection documentation and compliance guidance.'],
          ['Field data reporting', 'Accurate logs, mapping hotspots, and timely summaries.'],
          ['Community trust', 'Communicating sensitively across diverse households.'],
        ]
      ),
      role(
        'healthcare-admin',
        'Clinical Research / Healthcare Administrator',
        'Coordinates hospital operations, patient flow, quality standards, or clinical trials.',
        [
          ['Healthcare workflows', 'Admissions, billing, medical records, and scheduling.'],
          ['Ethics & Good Clinical Practice', 'Informed consent, privacy, and protocol adherence.'],
          ['Quality & accreditation basics', 'Patient safety indicators and incident logs.'],
          ['Spreadsheets & reporting', 'Occupancy, wait-time, and budget dashboards.'],
          ['Vendor & inventory tracking', 'Medical consumables and service contracts.'],
          ['Stakeholder coordination', 'Bridging clinical staff, patients, and management.'],
        ]
      ),
    ],
  },
];
