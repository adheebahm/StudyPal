// Career catalog data — Fields 9 to 16 (easy to edit independently of UI)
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

export const CAREERS_PART_B = [
  {
    id: 'science',
    name: 'Science and Research',
    shortName: 'Science & Research',
    icon: 'FlaskConical',
    description: 'Laboratory research, biotech, chemistry, environment, statistics, and food QA.',
    roles: [
      role(
        'lab-research-assistant',
        'Laboratory Research Assistant',
        'Runs experiments, maintains samples, and analyses lab data (BSc degree required).',
        [
          ['Lab safety & GLP', 'Chemical hygiene, PPE, waste disposal, and SDS reading.'],
          ['Core bench techniques', 'Pipetting, solutions, dilutions, and instrument calibration.'],
          ['Experimental design', 'Controls, replicates, and minimizing systematic error.'],
          ['Lab notebook discipline', 'Reproducible protocols, timestamps, and raw-data logs.'],
          ['Data analysis (Excel/R)', 'Descriptive stats, error bars, and clean plots.'],
          ['Literature searching', 'Finding and citing peer-reviewed papers accurately.'],
        ]
      ),
      role(
        'biotechnologist',
        'Biotechnologist / Microbiologist',
        'Works in food, pharma, or molecular laboratories (BSc in biology/microbiology typical).',
        [
          ['Aseptic technique', 'Sterile culture handling and contamination prevention.'],
          ['Microscopy & staining', 'Identifying cell and microbial morphology accurately.'],
          ['PCR & molecular basics', 'DNA extraction, gel checks, and primer concepts.'],
          ['Biotech QA & biosafety', 'Biohazard levels, autoclaving, and audit logs.'],
          ['Data recording & stats', 'Growth curves, assay validation, and reporting.'],
          ['Team precision', 'Coordinating shared instruments and shift handovers.'],
        ]
      ),
      role(
        'analytical-chemist',
        'Analytical Chemist',
        'Conducts QC testing, spectroscopy, and chromatography for industry or research labs.',
        [
          ['Stoichiometry & solution prep', 'Molarity, standards, blanks, and accurate weighing.'],
          ['Wet chemistry & titration', 'Reliable endpoints, repeatability, and calibration.'],
          ['Instrumentation (HPLC/UV-Vis)', 'Sample prep, peak reading, and troubleshooting.'],
          ['Method validation & QC', 'Accuracy, precision, LOD/LOQ, and control samples.'],
          ['Chemical safety', 'Fume hoods, solvent storage, and spill response.'],
          ['Clear lab reports', 'Traceable calculations and uncertainty notes.'],
        ]
      ),
      role(
        'environmental-scientist',
        'Environmental Scientist',
        'Monitors air, water, waste, and EIA compliance (environmental/science degree typical).',
        [
          ['Field sampling protocols', 'Water, soil, and air sampling with chain of custody.'],
          ['Environmental parameters', 'pH, BOD/COD, turbidity, heavy metals, and noise.'],
          ['EIA & regulations', 'Sri Lankan CEA guidelines and mitigation checklists.'],
          ['GIS basics', 'Mapping sample sites, watersheds, and land-use change.'],
          ['Data analysis & reporting', 'Comparing measurements against legal thresholds.'],
          ['Community consultation', 'Explaining environmental findings clearly to locals.'],
        ]
      ),
      role(
        'bioinformatics-analyst',
        'Bioinformatics / Computational Analyst',
        'Analyses biological datasets using Python, R, and reproducible pipelines.',
        [
          ['Molecular biology basics', 'DNA, RNA, proteins, sequencing, and gene expression.'],
          ['Linux command line', 'Text processing, scripts, and batch jobs.'],
          ['Python or R programming', 'Data wrangling, notebooks, and visualization.'],
          ['Statistics for genomics', 'Multiple testing, clustering, and differential analysis.'],
          ['Sequence tools & databases', 'FASTA/FASTQ formats, BLAST, and NCBI/Ensembl.'],
          ['Reproducibility (Git)', 'Versioned scripts, environments, and clear READMEs.'],
        ]
      ),
      role(
        'statistician',
        'Statistician / Biostatistician',
        'Designs surveys, experiments, and statistical models across research and policy.',
        [
          ['Probability & inference', 'Sampling distributions, p-values, and confidence intervals.'],
          ['Survey & experiment design', 'Power calculations, randomization, and bias control.'],
          ['Regression & modelling', 'Linear, logistic, survival, and mixed models.'],
          ['R or Python stats stack', 'Reproducible scripts, diagnostics, and tables.'],
          ['Data visualization', 'Showing uncertainty honestly with clean charts.'],
          ['Plain-language explanation', 'Translating statistical limits for decision-makers.'],
        ]
      ),
      role(
        'food-safety-qa',
        'Food Safety & Quality Assurance Officer',
        'Enforces HACCP, SLS, and ISO 22000 standards in food manufacturing and exports.',
        [
          ['Food hygiene & GMP', 'Personal hygiene, pest control, and allergen separation.'],
          ['HACCP principles', 'Hazard analysis, CCP limits, and corrective actions.'],
          ['ISO 22000 / BRC basics', 'Internal audits, traceability, and mock recalls.'],
          ['Microbiological & chemical QC', 'Sampling plans, shelf-life, and swab checks.'],
          ['Document & non-conformance control', 'Maintaining export-ready certification logs.'],
          ['Floor-level coaching', 'Building practical safety habits with line workers.'],
        ]
      ),
      role(
        'university-demonstrator',
        'University Demonstrator / Graduate Fellow',
        'Assists undergraduate labs, tutorials, and faculty research (honours degree typical).',
        [
          ['Core subject mastery', 'Explaining concepts clearly from multiple angles.'],
          ['Lab supervision & safety', 'Briefing students and preventing hazards calmly.'],
          ['Grading & rubric fairness', 'Consistent marking and constructive written feedback.'],
          ['Research ethics & citations', 'Academic integrity and reference management.'],
          ['Time management', 'Balancing teaching duties with postgraduate study.'],
          ['Approachable mentoring', 'Helping hesitant students ask questions confidently.'],
        ]
      ),
      role(
        'scientific-writer',
        'Scientific Technical Writer',
        'Documents protocols, grant proposals, and research publications clearly.',
        [
          ['Scientific reading comprehension', 'Distilling dense methods and results accurately.'],
          ['Structured writing (IMRaD)', 'Clear abstracts, methods, tables, and captions.'],
          ['Citation management', 'Zotero/Mendeley and journal style adherence.'],
          ['Data & figure formatting', 'Readable, accurate charts without distortion.'],
          ['Editing for precision', 'Removing jargon and verifying every numerical claim.'],
          ['Ethics & disclosure', 'Authorship rules, copyright, and avoiding plagiarism.'],
        ]
      ),
    ],
  },
  {
    id: 'agriculture',
    name: 'Agriculture, Food and Environment',
    shortName: 'Agriculture & Env.',
    icon: 'Sprout',
    description: 'Agronomy, plantation management, food tech, vet science, GIS, and exports.',
    roles: [
      role(
        'agri-extension-officer',
        'Agricultural Extension Officer',
        'Advises farmers on crops, pests, and sustainable practices (agriculture degree typical).',
        [
          ['Crop production fundamentals', 'Land prep, planting schedules, and nutrient timing.'],
          ['Pest & disease identification', 'Integrated Pest Management (IPM) and safe use.'],
          ['Soil & water basics', 'pH testing, mulching, and efficient irrigation.'],
          ['Farmer communication', 'Practical field demos in Sinhala, Tamil, or English.'],
          ['Climate-smart practices', 'Drought resilience, composting, and crop rotation.'],
          ['Field record keeping', 'Logging yield trends, subsidies, and adoption barriers.'],
        ]
      ),
      role(
        'agronomist',
        'Agronomist / Crop Scientist',
        'Improves crop yields, soil fertility, and irrigation planning (agriculture degree).',
        [
          ['Soil science & fertility', 'Macro/micronutrients, organic matter, and fertilizer plans.'],
          ['Plant physiology & breeding', 'Seed selection, stress tolerance, and growth stages.'],
          ['Field trial design', 'Replicated plots, statistical comparison, and yield data.'],
          ['Irrigation management', 'Drip/sprinkler scheduling and water-use efficiency.'],
          ['Excel & data logging', 'Cost-per-acre and seasonal productivity tracking.'],
          ['Advisory reporting', 'Turning trial results into simple grower guidelines.'],
        ]
      ),
      role(
        'plantation-executive',
        'Plantation Management Executive',
        'Oversees tea, rubber, or coconut estate operations and workforce planning in Sri Lanka.',
        [
          ['Estate field operations', 'Plucking/tapping rounds, pruning, and shade management.'],
          ['Factory processing basics', 'Withering, rolling, drying, and leaf-grade quality.'],
          ['Estate accounting & costing', 'Labour deployment, cost of production, and budgets.'],
          ['Worker welfare & IR', 'Fair rosters, housing/safety standards, and dialogue.'],
          ['Sustainability certifications', 'Rainforest Alliance, Fairtrade, and traceability.'],
          ['Resilient leadership', 'Managing weather swings and remote operations calmly.'],
        ]
      ),
      role(
        'food-technologist',
        'Food Technologist',
        'Develops new food products, packaging, and shelf-life protocols (food science degree).',
        [
          ['Food chemistry & microbiology', 'Spoilage mechanisms, pH, water activity, and preservation.'],
          ['Formulation & sensory testing', 'Balancing taste, texture, nutrition, and cost.'],
          ['Processing technologies', 'Thermal, drying, extrusion, and cold-chain basics.'],
          ['Packaging selection', 'Barrier films, labelling laws, and shelf-life trials.'],
          ['HACCP & food standards', 'Compliance with SLS, ISO 22000, and export rules.'],
          ['Cross-team handoff', 'Scaling lab recipes cleanly to factory production.'],
        ]
      ),
      role(
        'veterinary-surgeon',
        'Veterinary Surgeon',
        'Treats livestock and companion animals (BVSc degree + SLVC registration required).',
        [
          ['Animal anatomy & physiology', 'Species differences across livestock and pets.'],
          ['Clinical diagnosis & pathology', 'History taking, sampling, and disease differentials.'],
          ['Veterinary pharmacology', 'Safe dosing, withdrawal periods, and vaccines.'],
          ['Surgery & biosecurity', 'Aseptic procedures, zoonotic control, and PPE.'],
          ['Herd health & nutrition', 'Preventive programs for dairy, poultry, and farms.'],
          ['Compassionate communication', 'Guiding worried pet owners and rural farmers clearly.'],
        ]
      ),
      role(
        'aquaculture-officer',
        'Aquaculture / Fisheries Officer',
        'Manages coastal/inland fish farms, hatcheries, and sustainable aquatic stocks.',
        [
          ['Water quality management', 'Dissolved oxygen, ammonia, salinity, and pH monitoring.'],
          ['Hatchery & feed management', 'Stocking densities, FCR math, and nutrition.'],
          ['Aquatic disease prevention', 'Biosecurity, quarantine, and early symptom checks.'],
          ['Environmental compliance', 'Effluent control and sustainable coastal practices.'],
          ['Record keeping & Excel', 'Tracking survival rates, harvest weights, and margins.'],
          ['Field teamwork', 'Coordinating hands-on pond shifts and urgent aeration.'],
        ]
      ),
      role(
        'conservation-officer',
        'Environmental Conservation / Wildlife Officer',
        'Supports biodiversity surveys, habitat restoration, and protected-area management.',
        [
          ['Ecology & biodiversity', 'Local flora/fauna ID and ecosystem interactions.'],
          ['Survey & transect methods', 'Systematic counting, camera traps, and field logs.'],
          ['GIS & GPS navigation', 'Mapping habitats, corridors, and human-wildlife zones.'],
          ['Conservation law awareness', 'Fauna & Flora Ordinance and ethical handling rules.'],
          ['Report writing & data', 'Summarizing sightings and habitat threats clearly.'],
          ['Community engagement', 'Co-designing practical coexistence initiatives.'],
        ]
      ),
      role(
        'gis-specialist',
        'GIS & Remote Sensing Specialist',
        'Maps land use, flood risk, infrastructure, and agricultural zones.',
        [
          ['Coordinate systems & projections', 'WGS84, local grids, and datum accuracy.'],
          ['QGIS / ArcGIS fundamentals', 'Layers, symbology, joins, and clean map layouts.'],
          ['Spatial analysis', 'Buffers, overlays, terrain DEMs, and watershed tools.'],
          ['Remote sensing basics', 'Satellite bands, NDVI, and land-cover classification.'],
          ['Attribute data management', 'Clean tables, SQL filtering, and metadata docs.'],
          ['Visual storytelling', 'Maps readable by engineers, planners, and citizens.'],
        ]
      ),
      role(
        'agribusiness-export-coord',
        'Agribusiness / Export Coordinator',
        'Manages spice, tea, and fresh-produce export chains, quality, and documentation.',
        [
          ['Agri value-chain basics', 'Sourcing, grading, post-harvest handling, and cold chain.'],
          ['Export documentation', 'Phytosanitary certificates, COO, packing lists, and B/L.'],
          ['Quality & certification rules', 'Organic, EU/US MRL limits, and traceability.'],
          ['Costing & Incoterms', 'FOB/CIF pricing, freight quotes, and margins.'],
          ['Supplier relationships', 'Coordinating reliably with growers and packhouses.'],
          ['Responsive buyer comms', 'Managing timelines and quality updates transparently.'],
        ]
      ),
    ],
  },
  {
    id: 'education',
    name: 'Education and Training',
    shortName: 'Education',
    icon: 'GraduationCap',
    description: 'Teaching, lecturing, curriculum design, corporate training, and EdTech.',
    roles: [
      role(
        'school-teacher',
        'School Teacher',
        'Plans lessons and teaches national/international curricula (teaching qualification / NIE or degree).',
        [
          ['Subject mastery', 'Breaking syllabus topics into clear, accurate steps.'],
          ['Lesson planning', 'Objectives, pacing, activities, and exit checks.'],
          ['Classroom management', 'Calm routines, clear expectations, and mutual respect.'],
          ['Formative assessment', 'Quizzes, constructive feedback, and tracking gaps.'],
          ['Differentiated instruction', 'Supporting both struggling and fast-finishing students.'],
          ['Parent & peer communication', 'Sharing progress sensitively and collaboratively.'],
        ]
      ),
      role(
        'assistant-lecturer',
        'University Assistant Lecturer / Tutor',
        'Teaches undergraduate courses and supervises projects (honours/postgraduate typical).',
        [
          ['Deep domain fluency', 'Connecting theory to real-world problems and research.'],
          ['Lecture & tutorial design', 'Active learning, worked examples, and pacing.'],
          ['Fair assessment design', 'Aligned exam questions, rubrics, and moderation.'],
          ['Project supervision', 'Guiding research scope, literature, and milestones.'],
          ['Academic integrity', 'Modelling honest citation and clear writing standards.'],
          ['Public speaking & mentoring', 'Holding large rooms clearly and welcoming questions.'],
        ]
      ),
      role(
        'instructional-designer',
        'Curriculum & Instructional Designer',
        'Builds structured courses, rubrics, and engaging e-learning modules.',
        [
          ['Backward design & Bloom’s', 'Starting from measurable learning outcomes.'],
          ['Content chunking', 'Keeping lessons focused, scannable, and low-overload.'],
          ['Assessment alignment', 'Matching quizzes and projects directly to outcomes.'],
          ['Authoring & LMS tools', 'Articulate, H5P, Moodle, or Google Classroom.'],
          ['Accessibility & UDL', 'Captions, readable contrast, and multiple formats.'],
          ['SME collaboration', 'Interviewing experts and translating jargon simply.'],
        ]
      ),
      role(
        'early-childhood-educator',
        'Early Childhood Educator',
        'Supports foundational play-based learning and child development (diploma typical).',
        [
          ['Child development milestones', 'Physical, social, emotional, and language stages.'],
          ['Play-based lesson planning', 'Sensory, motor, storytelling, and creative activities.'],
          ['Child safety & safeguarding', 'Hygiene, supervision ratios, and first-aid awareness.'],
          ['Positive guidance', 'Gentle routines, patience, and emotional coaching.'],
          ['Observation logs', 'Documenting strengths and milestones respectfully.'],
          ['Family partnership', 'Warm, clear daily updates for parents and carers.'],
        ]
      ),
      role(
        'corporate-trainer',
        'Corporate Trainer / Facilitator',
        'Delivers workplace soft-skills, onboarding, and technical training workshops.',
        [
          ['Adult learning principles', 'Practical, scenario-led sessions over passive slides.'],
          ['Facilitation techniques', 'Handling quiet rooms, questions, and timeboxes.'],
          ['Slide & handout design', 'Visual clarity and memorable job aids.'],
          ['Needs assessment', 'Customizing examples to the audience’s real jobs.'],
          ['Feedback & impact tracking', 'Collecting evaluations and follow-up actions.'],
          ['Executive presence', 'Energetic, approachable, and well-prepared delivery.'],
        ]
      ),
      role(
        'sen-teacher',
        'Special Education Needs (SEN) Teacher',
        'Adapts learning plans for diverse learners (specialist qualification typical).',
        [
          ['Understanding neurodiversity', 'Supporting autism, dyslexia, ADHD, and sensory needs.'],
          ['Individualized Education Plans', 'Setting achievable, tracked learner goals.'],
          ['Scaffolded materials', 'Visual schedules, multisensory aids, and assistive tech.'],
          ['Behaviour support strategies', 'Calm de-escalation and identifying triggers.'],
          ['Progress documentation', 'Objective notes shared with families and therapists.'],
          ['Patience & advocacy', 'Focusing on dignity, strengths, and inclusion.'],
        ]
      ),
      role(
        'language-instructor',
        'English / Language Instructor (TESOL)',
        'Teaches ESL, IELTS, academic writing, and workplace communication.',
        [
          ['Grammar & pronunciation clarity', 'Explaining usage simply with realistic examples.'],
          ['Four-skills lesson design', 'Balancing speaking, listening, reading, and writing.'],
          ['Error correction etiquette', 'Encouraging fluency while targeting recurring errors.'],
          ['Test-prep familiarity', 'Rubrics and timing strategies for IELTS/exams.'],
          ['Interactive online teaching', 'Using breakouts, polls, and shared boards smoothly.'],
          ['Cultural warmth', 'Building learner confidence to speak without fear.'],
        ]
      ),
      role(
        'educational-counsellor',
        'Educational Counsellor / Advisor',
        'Guides students on academic choices, study habits, wellbeing, and careers.',
        [
          ['Active listening & ethics', 'Non-judgmental support and strict confidentiality.'],
          ['Study-skills coaching', 'Planning, memory techniques, and exam stress tools.'],
          ['Pathway knowledge', 'Local degrees, vocational routes, and scholarships.'],
          ['Safeguarding & referral', 'Knowing when to escalate to licensed clinicians.'],
          ['Workshop presentation', 'Running orientation and career-readiness sessions.'],
          ['Accurate advising records', 'Tracking follow-ups respectfully.'],
        ]
      ),
      role(
        'edtech-content-specialist',
        'EdTech Content Specialist',
        'Produces digital lessons, question banks, and interactive student practice tools.',
        [
          ['Curriculum mapping', 'Aligning content tags tightly to official syllabi.'],
          ['Question writing', 'Clear stems, plausible distractors, and worked solutions.'],
          ['Scriptwriting for micro-videos', 'Short, engaging explanations with visual cues.'],
          ['QA & accuracy review', 'Eliminating typos, ambiguities, and wrong keys.'],
          ['Basic LMS/CMS tools', 'Publishing, tagging, and formatting content cleanly.'],
          ['Student-first clarity', 'Writing at the exact reading level of the target grade.'],
        ]
      ),
    ],
  },
  {
    id: 'law-public',
    name: 'Law and Public Administration',
    shortName: 'Law & Public Admin',
    icon: 'Scale',
    description: 'Legal practice, compliance, governance, public policy, and development sector.',
    roles: [
      role(
        'attorney-at-law',
        'Attorney-at-Law / Litigation Lawyer',
        'Represents clients in court (LLB + Law College + Supreme Court admission required).',
        [
          ['Core substantive law', 'Constitutional, contract, tort, criminal, and property law.'],
          ['Legal research & statutes', 'Case-law analysis, citations, and statutory reading.'],
          ['Pleadings & legal drafting', 'Plaints, objections, affidavits, and motions.'],
          ['Court procedure & evidence', 'Civil/criminal procedure rules and admissibility.'],
          ['Oral advocacy', 'Structured, calm, persuasive submissions.'],
          ['Professional ethics', 'Confidentiality, conflicts of interest, and duty to court.'],
        ]
      ),
      role(
        'corporate-legal-counsel',
        'Corporate Legal Counsel / Legal Officer',
        'Drafts contracts and manages corporate compliance (Attorney-at-Law required to practise).',
        [
          ['Contract drafting & review', 'SLAs, NDAs, employment, indemnity, and liability caps.'],
          ['Corporate law basics', 'Companies Act duties, board resolutions, and filings.'],
          ['Regulatory compliance', 'Data privacy, consumer, and sector-specific rules.'],
          ['Commercial risk judgement', 'Flagging real business risks without blocking deals.'],
          ['Negotiation skills', 'Finding balanced clauses across counterparties.'],
          ['Plain-language briefs', 'Explaining legal options clearly to executives.'],
        ]
      ),
      role(
        'company-secretary',
        'Company Secretary',
        'Handles governance, board filings, and statutory registers (registered/chartered qualification).',
        [
          ['Companies Act compliance', 'Share allotments, transfers, annual returns, and ROC filings.'],
          ['Board & AGM procedures', 'Agendas, notices, quorum, and precise minutes.'],
          ['Statutory registers', 'Maintaining accurate directors and shareholder records.'],
          ['Corporate governance codes', 'Conflicts, disclosures, and committee charters.'],
          ['Deadline & calendar control', 'Tracking every statutory filing date zero-miss.'],
          ['Discretion & diplomacy', 'Working neutrally with directors and auditors.'],
        ]
      ),
      role(
        'paralegal',
        'Paralegal / Legal Research Assistant',
        'Supports case research, document management, and preliminary legal drafting.',
        [
          ['Legal terminology & research', 'Finding relevant cases, legislation, and amendments.'],
          ['Document bundling', 'Indexing pleadings, exhibits, and chronologies cleanly.'],
          ['Drafting templates', 'Letters, simple agreements, and summaries for review.'],
          ['Case calendar tracking', 'Court dates, limitation periods, and client reminders.'],
          ['Proofreading precision', 'Checking names, dates, references, and clauses.'],
          ['Confidential handling', 'Protecting privileged client files securely.'],
        ]
      ),
      role(
        'conveyancing-clerk',
        'Conveyancing / Notarial Clerk',
        'Assists land deeds, title investigations, and property transfers under a notary.',
        [
          ['Property & land law basics', 'Deeds, plans, encumbrances, and mortgage bonds.'],
          ['Title searches', 'Tracing pedigree at Land Registry offices thoroughly.'],
          ['Deed drafting support', 'Accurate boundaries, stamps, and party schedules.'],
          ['Checklist discipline', 'Tracking tax clearance, consents, and registration dates.'],
          ['Office filing & indexing', 'Keeping protocols and duplicate deeds safe.'],
          ['Client clarity', 'Explaining steps and required documents patiently.'],
        ]
      ),
      role(
        'slas-officer',
        'Public Administration Officer (SLAS)',
        'Executes public policy and district services (SLAS competitive exam required).',
        [
          ['Public sector regulations', 'Establishments Code, Financial Regulations (FR), and procurement.'],
          ['Administrative writing', 'Official memos, minutes, circulars, and cabinet notes.'],
          ['Public budgeting basics', 'Allocations, audits, and transparent fund usage.'],
          ['Policy implementation', 'Turning national directives into local delivery plans.'],
          ['Citizen-centred ethics', 'Fair, impartial, accountable public service.'],
          ['Stakeholder coordination', 'Aligning ministries, local authorities, and communities.'],
        ]
      ),
      role(
        'policy-analyst',
        'Policy & Governance Analyst',
        'Evaluates public regulations, budgets, and social programs using evidence.',
        [
          ['Public policy frameworks', 'Problem framing, options appraisal, and trade-offs.'],
          ['Quantitative & data literacy', 'Reading national statistics and Excel comparisons.'],
          ['Qualitative research', 'Stakeholder interviews, consultations, and synthesis.'],
          ['Policy brief writing', 'Sharp executive summaries with actionable options.'],
          ['Monitoring & evaluation', 'Outcome indicators, baselines, and impact review.'],
          ['Balanced objectivity', 'Presenting pros, cons, and unintended risks honestly.'],
        ]
      ),
      role(
        'compliance-risk-officer',
        'Compliance & Risk Officer',
        'Monitors AML, data privacy, and regulatory obligations across institutions.',
        [
          ['Regulatory framework reading', 'Mapping CBSL, SEC, or sector directives to controls.'],
          ['AML / KYC / CFT basics', 'Customer risk rating and suspicious transaction reporting.'],
          ['Risk registers & matrices', 'Likelihood, impact, owners, and mitigation plans.'],
          ['Control testing & audits', 'Sampling evidence and tracking closure of gaps.'],
          ['Data protection awareness', 'Consent, minimization, and breach escalation.'],
          ['Calm escalation', 'Communicating non-compliance clearly without blame.'],
        ]
      ),
      role(
        'ngo-program-officer',
        'NGO / Development Program Officer',
        'Coordinates community projects, grants, safeguarding, and donor reporting.',
        [
          ['Project cycle & logframes', 'Inputs, outputs, outcomes, and realistic timelines.'],
          ['M&E data collection', 'Surveys, attendance logs, and impact verification.'],
          ['Grant & donor reporting', 'Clear narrative and budget-variance updates.'],
          ['Safeguarding & inclusion', 'Ethical, gender-sensitive, and do-no-harm practice.'],
          ['Field coordination', 'Working respectfully with local leaders and partners.'],
          ['Budget accountability', 'Maintaining transparent vouchers and procurement files.'],
        ]
      ),
    ],
  },
  {
    id: 'tourism',
    name: 'Tourism and Hospitality',
    shortName: 'Tourism & Hospitality',
    icon: 'Compass',
    description: 'Hotels, F&B, tour operations, guiding, MICE events, and eco-tourism.',
    roles: [
      role(
        'hotel-front-office',
        'Hotel Front Office Executive',
        'Manages guest check-in, reservations, and service recovery calmly.',
        [
          ['PMS software basics', 'Check-in/out, room assignments, and billing accuracy.'],
          ['Hospitality etiquette', 'Warm welcomes, cultural respect, and active listening.'],
          ['Service recovery', 'Resolving complaints gracefully and owning follow-through.'],
          ['Upselling ethically', 'Recommending upgrades and local experiences naturally.'],
          ['Cash & night-audit basics', 'Balancing folios, cards, and foreign currency logs.'],
          ['Clear English & languages', 'Communicating smoothly with international guests.'],
        ]
      ),
      role(
        'fb-supervisor',
        'Food & Beverage (F&B) Supervisor',
        'Runs restaurant/banquet service, stock control, and food hygiene standards.',
        [
          ['Service standards', 'Table setting, sequence of service, and beverage pairing.'],
          ['Food safety (HACCP/GMP)', 'Allergens, temperatures, and clean service areas.'],
          ['POS & inventory tracking', 'Stock counts, par levels, and wastage control.'],
          ['Shift rostering & briefing', 'Assigning stations clearly before peak service.'],
          ['Cost & margin awareness', 'Understanding menu pricing and portion consistency.'],
          ['Team leadership on floor', 'Supporting staff calmly during busy banquets.'],
        ]
      ),
      role(
        'tour-operations',
        'Travel & Tour Operations Executive',
        'Designs Sri Lankan itineraries, transport bookings, and DMC coordination.',
        [
          ['Destination knowledge', 'Routes, drive times, seasons, and cultural highlights.'],
          ['Itinerary costing', 'Hotels, guides, transport, tickets, and margin math.'],
          ['Supplier coordination', 'Confirming vouchers, guides, and special requests.'],
          ['Travel documentation', 'Visas, flight changes, insurance, and briefings.'],
          ['Problem solving on the road', 'Handling weather delays or rebookings swiftly.'],
          ['Warm guest communication', 'Prompt, clear responses across email and WhatsApp.'],
        ]
      ),
      role(
        'tourist-guide',
        'Licensed Tourist Guide',
        'Leads cultural, wildlife, and heritage tours (SLTDA guide licence required).',
        [
          ['Sri Lankan history & culture', 'Accurate, engaging context across heritage sites.'],
          ['Nature & wildlife ethics', 'Safe, respectful viewing and conservation facts.'],
          ['Storytelling & pacing', 'Keeping diverse groups interested without lecturing.'],
          ['Safety & first-aid basics', 'Heat, hydration, emergencies, and group headcounts.'],
          ['Regulatory & ethics rules', 'SLTDA standards, transparent pricing, and zero scams.'],
          ['Language fluency', 'Clear English or foreign languages with warm rapport.'],
        ]
      ),
      role(
        'event-mice-coordinator',
        'Event & MICE Coordinator',
        'Plans conferences, weddings, exhibitions, and corporate hospitality events.',
        [
          ['Run-of-show planning', 'Minute-by-minute schedules, cues, and contingencies.'],
          ['Budget & vendor quotes', 'AV, decor, catering, seating, and payment tracking.'],
          ['Floor plans & capacity', 'Safe access, stage sightlines, and registration flow.'],
          ['Client brief alignment', 'Confirming specs in writing to prevent surprises.'],
          ['On-site crisis composure', 'Solving missing gear or timing slips invisibly.'],
          ['Post-event wrap-up', 'Feedback summaries, invoices, and lessons logged.'],
        ]
      ),
      role(
        'housekeeping-supervisor',
        'Housekeeping Supervisor',
        'Maintains room quality, hygiene inspections, linen control, and staff rosters.',
        [
          ['Room inspection standards', 'Systematic cleanliness checks and defect logging.'],
          ['Chemical & safety handling', 'Correct dilution, PPE, and eco-friendly practices.'],
          ['Linen & minibar inventory', 'Par levels, laundry turnaround, and loss tracking.'],
          ['Staff scheduling', 'Balancing room loads fairly across shifts.'],
          ['Lost-and-found ethics', 'Strict logging and secure return procedures.'],
          ['Supportive supervision', 'Coaching teams respectfully for consistent pride.'],
        ]
      ),
      role(
        'culinary-associate',
        'Chef de Partie / Culinary Associate',
        'Executes kitchen prep, dish consistency, plating, and HACCP food safety.',
        [
          ['Knife skills & prep (mise en place)', 'Safe cuts, speed, and tidy stations.'],
          ['Core cooking methods', 'Stocks, sauces, roasting, Sri Lankan & global basics.'],
          ['Food safety & allergens', 'Cross-contamination prevention and fridge temps.'],
          ['Recipe costing & portioning', 'Reducing trim waste and maintaining margins.'],
          ['Plating & presentation', 'Visual balance, warmth, and consistent standards.'],
          ['Kitchen composure', 'Clear call-backs and teamwork during ticket rushes.'],
        ]
      ),
      role(
        'revenue-reservations-analyst',
        'Revenue & Reservations Analyst',
        'Optimizes hotel room pricing, OTA channels, and occupancy forecasts.',
        [
          ['Hospitality KPIs', 'Occupancy, ADR, RevPAR, and booking lead times.'],
          ['OTA & channel management', 'Rate parity, promotions, and inventory rules.'],
          ['Excel forecasting', 'Tracking seasonal demand, events, and pickup pace.'],
          ['Pricing strategy basics', 'Balancing volume vs rate across segments.'],
          ['Data accuracy', 'Reconciling reservations cleanly across systems.'],
          ['Cross-team comms', 'Aligning sales, marketing, and front office weekly.'],
        ]
      ),
      role(
        'eco-tourism-coordinator',
        'Sustainable / Eco-Tourism Coordinator',
        'Develops low-impact community, heritage, and conservation tourism experiences.',
        [
          ['Sustainability principles', 'Waste, water, energy, and local-benefit tracking.'],
          ['Community co-design', 'Partnering fairly with rural hosts and artisans.'],
          ['Certification standards', 'Green Globe / GSTC criteria and audits.'],
          ['Guest education', 'Encouraging respectful travel and low plastic habits.'],
          ['Impact storytelling', 'Documenting authentic initiatives without greenwashing.'],
          ['Project coordination', 'Running small pilots, budgets, and feedback reviews.'],
        ]
      ),
    ],
  },
  {
    id: 'logistics',
    name: 'Logistics and Supply Chain',
    shortName: 'Logistics & Supply',
    icon: 'Truck',
    description: 'Procurement, shipping, customs, warehousing, planning, and apparel merchandising.',
    roles: [
      role(
        'supply-chain-analyst',
        'Supply Chain Analyst',
        'Forecasts demand, monitors KPIs, and reduces stockouts and excess inventory.',
        [
          ['Supply chain fundamentals', 'Plan, source, make, deliver, and return flows.'],
          ['Excel & SQL analysis', 'Lead-time averages, safety stock, and ABC analysis.'],
          ['Inventory KPIs', 'OTIF, inventory turns, fill rate, and carrying cost.'],
          ['Forecasting basics', 'Moving averages, seasonality, and forecast error (MAPE).'],
          ['Dashboards (Power BI)', 'Highlighting bottlenecks clearly for ops teams.'],
          ['Clear cross-team comms', 'Aligning procurement, sales, and warehouse priorities.'],
        ]
      ),
      role(
        'procurement-executive',
        'Procurement / Purchasing Executive',
        'Sources suppliers, negotiates terms, and manages purchase orders end-to-end.',
        [
          ['RFQs & quote comparison', 'Total landed cost, quality, and payment terms.'],
          ['Vendor evaluation', 'Financial stability, lead times, and backup suppliers.'],
          ['Negotiation basics', 'Win-win pricing, MOQs, and service SLAs.'],
          ['PO & ERP workflow', 'Requisitions, approvals, goods receipt, and 3-way match.'],
          ['Ethical sourcing', 'Anti-bribery rules, fairness, and conflict declarations.'],
          ['Contract tracking', 'Monitoring renewal dates and price-variation clauses.'],
        ]
      ),
      role(
        'freight-forwarding',
        'Freight Forwarding / Shipping Executive',
        'Coordinates sea/air freight and Colombo port or export-import documentation.',
        [
          ['Incoterms 2020', 'EXW, FOB, CIF, DDP cost and risk transfer points.'],
          ['Shipping documentation', 'Bill of Lading, Airway Bill, packing list, invoice.'],
          ['Container & cargo types', 'FCL, LCL, reefer, and dangerous goods basics.'],
          ['Rate quoting & schedules', 'Comparing carriers, transshipment, and cut-off dates.'],
          ['Shipment tracking', 'Proactively alerting clients on delays or demurrage.'],
          ['Calm responsiveness', 'Handling urgent port or airline disruptions smoothly.'],
        ]
      ),
      role(
        'customs-clearance',
        'Customs Clearance / Import-Export Officer',
        'Handles HS codes, BOI/Customs declarations, and duties (CHA licence for signing).',
        [
          ['HS code classification', 'Accurate tariff lookup and product descriptions.'],
          ['ASYCUDA & BOI basics', 'CusDec preparation and exemption procedures.'],
          ['Duty & tax calculation', 'Import duty, VAT, PAL, and excise checks.'],
          ['Permit & agency compliance', 'SLSI, NMRA, quarantine, and import licences.'],
          ['Document precision', 'Matching invoice, weight, and certificates cleanly.'],
          ['Ethical compliance', 'Transparent valuation and accurate declarations.'],
        ]
      ),
      role(
        'warehouse-supervisor',
        'Warehouse & Inventory Supervisor',
        'Oversees receiving, storage, FIFO/FEFO picking, cycle counts, and safety.',
        [
          ['Receiving & put-away', 'Checking POs, damage reports, and bin locations.'],
          ['FIFO / FEFO & WMS', 'Barcode scanning, expiry control, and accuracy.'],
          ['Cycle counting', 'Investigating variances without halting operations.'],
          ['Warehouse safety', 'Forklift lanes, racking limits, and PPE compliance.'],
          ['Dispatch scheduling', 'Meeting truck cut-offs with complete load sheets.'],
          ['Team motivation', 'Organizing fair workloads and clean 5S aisles.'],
        ]
      ),
      role(
        'transport-fleet',
        'Transport & Fleet Coordinator',
        'Schedules dispatch, route plans, fuel efficiency, and on-time delivery SLAs.',
        [
          ['Route & load optimization', 'Grouping drops, truck capacity, and weight limits.'],
          ['Fleet tracking & telematics', 'GPS monitoring, delays, and turnaround times.'],
          ['Fuel & maintenance logs', 'Preventive servicing, tyres, and cost per km.'],
          ['Driver compliance & safety', 'Licences, rest hours, and incident reporting.'],
          ['Proof of delivery (POD)', 'Closing trips cleanly for timely customer billing.'],
          ['Dispatch composure', 'Rerouting swiftly during breakdowns or traffic.'],
        ]
      ),
      role(
        'demand-planner',
        'Demand & Production Planner',
        'Aligns raw-material supply and sales forecasts with factory production schedules.',
        [
          ['MRP & BOM basics', 'Exploding finished-goods demand into material orders.'],
          ['Sales & Ops Planning (S&OP)', 'Running monthly demand-supply balance meetings.'],
          ['Excel scheduling', 'Capacity checks, changeover time, and stock cover.'],
          ['Buffer & lead-time risk', 'Protecting key SKUs without overstocking cash.'],
          ['Data analysis', 'Identifying promotional spikes and slow-moving stock.'],
          ['Cross-team negotiation', 'Managing trade-offs between sales and production.'],
        ]
      ),
      role(
        'port-terminal-ops',
        'Port / Terminal Operations Officer',
        'Tracks vessel schedules, berth allocation, yard stacking, and container flow.',
        [
          ['Terminal workflow basics', 'Gate-in, yard stacking, stowage, and vessel discharge.'],
          ['TOS systems & manifests', 'Accurate container IDs, seals, and status updates.'],
          ['Berth & crane coordination', 'Maximizing moves per hour safely.'],
          ['Maritime safety & security', 'ISPS code awareness, PPE, and hazard zones.'],
          ['Shift handover accuracy', 'Clear logs for continuous 24/7 port operations.'],
          ['Quick decision making', 'Resolving yard congestion and equipment swaps.'],
        ]
      ),
      role(
        'apparel-merchandiser',
        'Apparel Merchandiser',
        'Connects global fashion buyers with Sri Lankan garment costing and production.',
        [
          ['Garment construction & fabrics', 'GSM, trims, washes, and basic spec sheets.'],
          ['Costing & SMV basics', 'Fabric yield, trims, labour cost, and FOB quotes.'],
          ['Critical Path (TNA) tracking', 'Samples, approvals, fabric arrival, and ex-factory dates.'],
          ['ERP & Excel trackers', 'PO breakdowns by colour, size, and ship mode.'],
          ['Quality & testing standards', 'Buyer compliance, shrinkage, and lab dips.'],
          ['Buyer communication', 'Updating overseas buyers proactively on risks.'],
        ]
      ),
    ],
  },
  {
    id: 'construction',
    name: 'Construction and Architecture',
    shortName: 'Construction & Arch.',
    icon: 'Building2',
    description: 'Architecture, quantity surveying, site engineering, BIM, planning, and HSE.',
    roles: [
      role(
        'architect',
        'Architect',
        'Designs buildings and spatial plans (BArch + SLIA charter required to sign plans).',
        [
          ['Design thinking & spatial flow', 'Light, ventilation, climate, and human scale.'],
          ['Hand sketching & concept models', 'Testing ideas rapidly before software detail.'],
          ['AutoCAD & Revit / ArchiCAD', 'Plans, sections, elevations, and sheet sets.'],
          ['3D visualization', 'SketchUp/Rhino/Lumion renders for clear client review.'],
          ['Building regs & tropical design', 'Setbacks, fire egress, UDA rules, and passive cooling.'],
          ['Client & consultant comms', 'Coordinating structural, MEP, and QS inputs smoothly.'],
        ]
      ),
      role(
        'quantity-surveyor',
        'Quantity Surveyor (QS)',
        'Prepares BOQs, cost estimates, tenders, and valuations (IQSSL/RICS pathway typical).',
        [
          ['Reading drawings & specs', 'Architectural, structural, and MEP scope take-off.'],
          ['Measurement standards (SLS/SMM)', 'Accurate quantities across trades and preliminaries.'],
          ['Excel & costing software', 'Clean BOQ schedules, rate build-ups, and formulas.'],
          ['Tendering & procurement', 'Comparing contractor bids fairly and spotting tags.'],
          ['Contract administration', 'IPC valuations, variations, and final accounts.'],
          ['Commercial ethics', 'Fair, defensible figures backed by clear records.'],
        ]
      ),
      role(
        'site-engineer',
        'Site Engineer',
        'Supervises daily construction quality, safety, and progress (civil degree/diploma).',
        [
          ['Setting out & surveying', 'Levels, total station basics, and grid checks.'],
          ['Drawing interpretation', 'Checking reinforcement, formwork, and MEP sleeves.'],
          ['Material & concrete QA', 'Slump tests, cube sampling, and curing records.'],
          ['Daily site diaries & RFIs', 'Logging weather, labour, progress, and issues.'],
          ['HSE safety vigilance', 'Scaffolding, excavations, PPE, and toolbox talks.'],
          ['Practical problem solving', 'Coordinating foremen and trades calmly on site.'],
        ]
      ),
      role(
        'construction-pm',
        'Construction Project Manager',
        'Controls programme, subcontractors, contracts, quality, and budget.',
        [
          ['Programme scheduling (MS Project)', 'WBS, milestones, dependencies, and critical path.'],
          ['Cost & cash-flow control', 'Tracking earned value, variations, and budgets.'],
          ['Contract basics (ICTAD/FIDIC)', 'Notices, extensions of time, and dispute avoidance.'],
          ['Subcontractor coordination', 'Weekly look-aheads and resolving interface clashes.'],
          ['HSE & quality leadership', 'Zero-compromise culture for safety and defects.'],
          ['Client reporting', 'Honest progress updates and early risk flags.'],
        ]
      ),
      role(
        'structural-engineer',
        'Structural Engineer',
        'Analyses and designs load-bearing frames (civil degree + IESL charter for sign-off).',
        [
          ['Mechanics & structural analysis', 'Moment distribution, shear, deflection, and stability.'],
          ['RC & steel design codes', 'Eurocode/BS basics for slabs, beams, columns, footings.'],
          ['Analysis software (ETABS/SAP2000)', 'Modelling loads accurately and sanity-checking outputs.'],
          ['Geotechnical interface', 'Bearing capacity, settlements, and pile basics.'],
          ['Structural detailing', 'Readable rebar schedules and ductile connections.'],
          ['Safety responsibility', 'Checking assumptions independently before issuing.'],
        ]
      ),
      role(
        'town-planner',
        'Town & Country Planner',
        'Plans zoning, land use, and urban infrastructure (planning degree; ITPSL pathway).',
        [
          ['Urban & regional planning basics', 'Zoning, density, transit, and public-space equity.'],
          ['GIS & spatial mapping', 'Land-use layers, flood zones, and accessibility analysis.'],
          ['Planning legislation', 'UDA regulations, environmental limits, and approvals.'],
          ['Demographic & data analysis', 'Forecasting housing, water, and transport demand.'],
          ['Community consultation', 'Listening to residents and balancing competing needs.'],
          ['Policy report writing', 'Clear maps and actionable zoning recommendations.'],
        ]
      ),
      role(
        'interior-designer',
        'Interior Designer',
        'Designs functional, material-rich residential, hospitality, and commercial interiors.',
        [
          ['Space planning & ergonomics', 'Circulation, furniture scale, and accessibility.'],
          ['Materials, lighting & finishes', 'Durability, maintenance, humidity, and mood.'],
          ['CAD & 3D rendering', 'Detailed joinery drawings and realistic visuals.'],
          ['Colour & textile balance', 'Cohesive palettes suited to brand or home goals.'],
          ['Basic costing & sourcing', 'Mood boards with realistic local material budgets.'],
          ['Client presentation', 'Guiding non-technical clients clearly through choices.'],
        ]
      ),
      role(
        'bim-coordinator',
        'BIM / Revit Coordinator',
        'Builds 3D multidisciplinary models, runs clash detection, and standardizes data.',
        [
          ['Revit modelling standards', 'Families, worksets, levels, and clean geometry.'],
          ['BIM execution plans (ISO 19650)', 'Naming rules, LOD levels, and CDE workflows.'],
          ['Clash detection (Navisworks)', 'Running structural/MEP checks and tracking fixes.'],
          ['Schedule & quantity extraction', 'Reliable door, room, and material schedules.'],
          ['Model QA auditing', 'Spotting warnings, duplicates, and coordinate slips.'],
          ['Cross-discipline facilitation', 'Running focused coordination meetings with designers.'],
        ]
      ),
      role(
        'hse-officer',
        'Health, Safety & Environment (HSE) Officer',
        'Enforces construction/industrial safety audits, permits, and incident prevention.',
        [
          ['Hazard identification & JSA', 'Method statements, risk matrices, and controls.'],
          ['Permit-to-work systems', 'Heights, confined spaces, hot work, and lifting.'],
          ['Safety inspections & PPE', 'Daily walkdowns, corrective tracking, and audits.'],
          ['Incident investigation', 'Root-cause reporting without blame and legal logs.'],
          ['Emergency preparedness', 'Fire drills, first aid, and evacuation plans.'],
          ['Practical communication', 'Delivering engaging toolbox talks workers remember.'],
        ]
      ),
    ],
  },
  {
    id: 'arts-languages',
    name: 'Languages, Arts and Social Sciences',
    shortName: 'Arts & Languages',
    icon: 'BookOpen',
    description: 'Translation, editing, social research, economics, psychology, archives, and diplomacy.',
    roles: [
      role(
        'translator-interpreter',
        'Translator / Interpreter',
        'Converts text or speech across Sinhala, Tamil, English, or foreign languages.',
        [
          ['Bilingual mastery', 'Nuance, idioms, register, and cultural accuracy.'],
          ['Glossaries & domain research', 'Consistent legal, medical, or technical terms.'],
          ['CAT tools basics', 'Translation memory and quality checks (Trados/MemoQ).'],
          ['Active listening & note-taking', 'Capturing meaning swiftly during live interpreting.'],
          ['Self-editing & proofreading', 'Ensuring target text reads naturally, not literally.'],
          ['Neutrality & confidentiality', 'Translating faithfully without adding personal bias.'],
        ]
      ),
      role(
        'editor-proofreader',
        'Editor / Proofreader',
        'Refines structure, clarity, grammar, and house style for publishers and agencies.',
        [
          ['Grammar & style mastery', 'Syntax, punctuation, and consistent register.'],
          ['Structural editing', 'Improving flow, pacing, and logical organization.'],
          ['Style-guide adherence', 'Creating and applying consistent spelling/format rules.'],
          ['Fact & citation checking', 'Verifying names, dates, links, and sources.'],
          ['Track changes & workflow', 'Clean markups in Word, Google Docs, or CMS tools.'],
          ['Constructive diplomacy', 'Respecting the author’s voice while sharpening clarity.'],
        ]
      ),
      role(
        'social-researcher',
        'Sociologist / Social Researcher',
        'Designs qualitative and quantitative community studies and evidence reports.',
        [
          ['Research methodology', 'Sampling, surveys, interviews, and focus groups.'],
          ['Research ethics & consent', 'Anonymity, safeguarding, and cultural sensitivity.'],
          ['Qualitative coding (NVivo)', 'Extracting reliable themes from transcripts.'],
          ['Basic stats (SPSS/R/Excel)', 'Cross-tabs, comparisons, and descriptive summaries.'],
          ['Academic & policy writing', 'Balanced findings grounded clearly in data.'],
          ['Field adaptability', 'Building rapport respectfully across communities.'],
        ]
      ),
      role(
        'economist',
        'Economist / Development Researcher',
        'Analyses macro trends, trade, labour, inflation, and livelihood data.',
        [
          ['Micro & macro fundamentals', 'Supply/demand, fiscal policy, inflation, and trade.'],
          ['National data sources', 'Using CBSL, DCS, and World Bank datasets accurately.'],
          ['Econometrics basics', 'Regression, time series, and correlation vs causation.'],
          ['Excel / R / Stata', 'Cleaning indicators, indexing, and clean charts.'],
          ['Economic brief writing', 'Translating numbers into practical policy takeaways.'],
          ['Critical neutrality', 'Testing assumptions and stating model limitations.'],
        ]
      ),
      role(
        'psychologist-counsellor',
        'Psychologist / Counsellor',
        'Supports mental health and assessments (specific degree + supervised training/registration).',
        [
          ['Foundational psychology', 'Developmental, cognitive, and abnormal psychology basics.'],
          ['Active listening & empathy', 'Warm, non-judgmental, client-centred presence.'],
          ['Ethics & confidentiality', 'Informed consent, boundaries, and crisis referral.'],
          ['Psychological assessment basics', 'Standardized screening tools and limits.'],
          ['Case notes & documentation', 'Objective, secure session records.'],
          ['Self-care & supervision', 'Preventing burnout through reflective practice.'],
        ]
      ),
      role(
        'librarian-archivist',
        'Librarian / Archivist & Information Officer',
        'Manages catalogues, digital repositories, preservation, and research access.',
        [
          ['Cataloguing & metadata', 'Dewey/LC classification, Dublin Core, and indexing.'],
          ['Digital repository tools', 'DSpace, Koha, OCR, and backup workflows.'],
          ['Preservation basics', 'Handling fragile documents, humidity, and digitization.'],
          ['Information literacy coaching', 'Helping students search databases effectively.'],
          ['Copyright & access ethics', 'Fair use, open access, and archival privacy.'],
          ['Order & service warmth', 'Making collections effortless to discover.'],
        ]
      ),
      role(
        'diplomatic-ir-officer',
        'Diplomatic / International Relations Officer',
        'Tracks policy briefs, treaties, multilateral cooperation, and public diplomacy.',
        [
          ['International law & IR basics', 'Treaties, diplomacy, geopolitics, and trade blocs.'],
          ['Policy memo writing', 'Crisp backgrounders, talking points, and risk notes.'],
          ['Protocol & etiquette', 'Formal correspondence, seating, and cultural respect.'],
          ['Research & media monitoring', 'Tracking global developments from verified sources.'],
          ['Negotiation & consensus', 'Listening closely and building practical compromises.'],
          ['Public speaking & languages', 'Clear, measured communication across cultures.'],
        ]
      ),
      role(
        'museum-curator',
        'Cultural / Museum Curator',
        'Preserves heritage collections and designs educational exhibitions and stories.',
        [
          ['Art & heritage research', 'Provenance, historical accuracy, and context.'],
          ['Collection care & inventory', 'Condition reports, accession logs, and safe storage.'],
          ['Exhibition storytelling', 'Clear labels, visitor flow, and engaging themes.'],
          ['Educational programming', 'Guided visits, school packs, and public talks.'],
          ['Grant & donor proposals', 'Funding requests backed by preservation plans.'],
          ['Cultural sensitivity', 'Representing diverse communities respectfully.'],
        ]
      ),
      role(
        'localization-specialist',
        'Subtitling & Localization Specialist',
        'Adapts scripts, software, and media accurately for local audiences.',
        [
          ['Source & target fluency', 'Matching tone, humour, and cultural references naturally.'],
          ['Timecoding & reading speed', 'Subtitle length, line breaks, and sync discipline.'],
          ['UI string awareness', 'Handling placeholders, length limits, and context keys.'],
          ['Glossary & QA checks', 'Terminology consistency and proofread passes.'],
          ['Accessibility basics', 'SDH captions describing meaningful sounds clearly.'],
          ['Attention to detail', 'Zero truncated text, typos, or tone mismatches.'],
        ]
      ),
    ],
  },
];
