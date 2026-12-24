import type { Metadata } from "next";
import { absoluteUrl } from "@/lib/site";

export type SeoEntry = {
  title: string;
  description: string;
};

export const homeSeo: SeoEntry = {
  title: "KOMBAN | Certification Training & Consulting in India & UAE",
  description:
    "Explore KOMBAN's professional certification training and business consulting in India and the UAE. Build skills and strengthen governance and compliance.",
};

export const serviceSeo: Record<string, SeoEntry> = {
  "pci-dss": {
    title: "PCI DSS Consulting Services | KOMBAN",
    description:
      "Get PCI DSS consulting to assess payment card security, strengthen controls and support compliance across systems that store, process or transmit card data.",
  },
  cobit: {
    title: "COBIT IT Governance Consulting | KOMBAN",
    description:
      "Improve enterprise IT governance with COBIT consulting from KOMBAN. Align technology practices and governance processes with business objectives.",
  },
  "iso-42001-aims": {
    title: "ISO 42001 AI Management System Consulting | KOMBAN",
    description:
      "Prepare your organisation for responsible AI management with ISO 42001 consulting covering AI governance, risk management, controls and continual improvement.",
  },
  "iso-9001-qms": {
    title: "ISO 9001 Quality Management Consulting | KOMBAN",
    description:
      "Strengthen your quality management system with ISO 9001 consulting for implementation, process control, performance evaluation and continual improvement.",
  },
  cmmc: {
    title: "CMMC Consulting for Defence Supply Chains | KOMBAN",
    description:
      "Understand CMMC requirements and strengthen cybersecurity controls for defence supply chains. KOMBAN supports organisations preparing for compliance.",
  },
  hitrust: {
    title: "HITRUST Compliance Consulting | KOMBAN",
    description:
      "Strengthen information security and privacy with HITRUST consulting for framework alignment, risk assessment and control improvement across your organisation.",
  },
  "iso-27001-isms": {
    title: "ISO 27001 & ISO 27002 ISMS Consulting | KOMBAN",
    description:
      "Strengthen information security with ISO 27001 and ISO 27002 consulting. Assess risks, implement controls and improve your ISMS across your organisation.",
  },
  "iso-27701-pims": {
    title: "ISO 27701 Privacy Management Consulting | KOMBAN",
    description:
      "Develop a privacy information management system with ISO 27701 consulting. KOMBAN helps organisations address privacy controls and manage personal data.",
  },
  "iso-27017-cloud-security": {
    title: "ISO 27017 Cloud Security Consulting | KOMBAN",
    description:
      "Improve cloud security with ISO 27017 consulting. Define cloud security controls, shared responsibilities and risk management practices for your organisation.",
  },
  "iso-14001-ems": {
    title: "ISO 14001 Environmental Management Consulting | KOMBAN",
    description:
      "Improve environmental performance with ISO 14001 consulting for management systems, compliance obligations, operational controls and continual improvement.",
  },
  tisax: {
    title: "TISAX Automotive Cybersecurity Consulting | KOMBAN",
    description:
      "Support automotive information security requirements with TISAX consulting based on VDA ISA. Assess controls and prepare your organisation for assessment.",
  },
  gdpr: {
    title: "GDPR Data Protection Consulting | KOMBAN",
    description:
      "Strengthen data protection practices with GDPR consulting for privacy governance, personal data handling, compliance obligations and organisational readiness.",
  },
  dpdp: {
    title: "India DPDP Act Consulting Services | KOMBAN",
    description:
      "Prepare for India's DPDP Act with consulting on data governance, personal data processes, compliance gaps and implementation priorities.",
  },
  "iso-22301-bcms": {
    title: "ISO 22301 Business Continuity Consulting | KOMBAN",
    description:
      "Strengthen business resilience with ISO 22301 consulting for business continuity management, impact analysis, recovery planning and continual improvement.",
  },
  "nist-csf": {
    title: "NIST Cybersecurity Framework Consulting | KOMBAN",
    description:
      "Improve cybersecurity risk management with NIST CSF consulting. Assess security maturity and strengthen identify, protect, detect, respond and recover practices.",
  },
  "iso-31000": {
    title: "ISO 31000 Risk Management Consulting | KOMBAN",
    description:
      "Improve enterprise risk management with ISO 31000 consulting. Build structured approaches to identify, assess, treat and monitor business risks.",
  },
  "soc-1-soc-2": {
    title: "SOC 1 & SOC 2 Consulting Services | KOMBAN",
    description:
      "Prepare for customer assurance with SOC 1 and SOC 2 consulting. Review controls, identify gaps and strengthen service organisation reporting.",
  },
  "iso-20000-itsm": {
    title: "ISO 20000 IT Service Management Consulting | KOMBAN",
    description:
      "Improve IT service management with ISO/IEC 20000 consulting. Establish, implement and continually improve a service management system aligned with the standard.",
  },
  hipaa: {
    title: "HIPAA Compliance Consulting | KOMBAN",
    description:
      "Address healthcare privacy and security obligations with HIPAA consulting. Review safeguards and requirements for handling protected health information.",
  },
};

export const trainingSeo: Record<string, SeoEntry> = {
  "prince2-practitioner": {
    title: "PRINCE2 Practitioner Certification Training (Version 7) | KOMBAN",
    description:
      "Learn to apply and tailor the PRINCE2 Project Management methodology through PRINCE2 Practitioner certification training at KOMBAN. Prepare for the PeopleCert exam.",
  },
  "prince2-foundation": {
    title: "PRINCE2 Foundation Certification Training (Version 7) | KOMBAN",
    description:
      "Build a strong understanding of structured project management with PRINCE2 Foundation certification training at KOMBAN and prepare for the PeopleCert Foundation examination.",
  },
  "prince2-foundation-chennai": {
    title: "PRINCE2 Foundation Training in Chennai | KOMBAN",
    description:
      "PRINCE2 Foundation training in Chennai with live instructor-led sessions, PeopleCert exam voucher included, syllabus coverage, learner reviews and exam preparation.",
  },
  "msp-practitioner": {
    title: "MSP Practitioner Certification Training | KOMBAN",
    description:
      "Develop programme management skills with MSP Practitioner training, covering governance, benefits management, stakeholder engagement and risk practices.",
  },
  "msp-foundation": {
    title: "MSP Foundation Certification Training | KOMBAN",
    description:
      "Build a foundation in programme management with MSP Foundation training. Understand governance, strategic alignment, benefits realisation and transformation.",
  },
  "mop-foundation": {
    title: "MoP Foundation Certification Training | KOMBAN",
    description:
      "Learn portfolio management with MoP Foundation training. Explore strategic alignment, investment prioritisation, governance and benefits realisation.",
  },
  "mop-practitioner": {
    title: "MoP Practitioner Certification Training | KOMBAN",
    description:
      "Advance portfolio management skills with MoP Practitioner training. Learn to apply portfolio guidance, prioritise investments and manage benefits and risks.",
  },
  "p3o-practitioner": {
    title: "P3O Practitioner Certification Training | KOMBAN",
    description:
      "Develop portfolio, programme and project office capability with P3O Practitioner training. Learn office design, governance, business cases and decision support.",
  },
  "p3o-foundation": {
    title: "P3O Foundation Certification Training | KOMBAN",
    description:
      "Understand Portfolio, Programme and Project Offices with P3O Foundation training. Learn governance, reporting, resource management and support for delivery.",
  },
  "iso-iec-27001-isms-lead-implementer": {
    title: "ISO 27001 Lead Implementer Training | KOMBAN",
    description:
      "Develop the skills to implement an ISO 27001 ISMS, assess information security risks, plan controls and manage the implementation process through training.",
  },
  "itil-transformation-v5": {
    title: "ITIL Transformation Training | KOMBAN",
    description:
      "Build ITIL Transformation skills for digital services and organisational change. Learn governance, strategic alignment and continual improvement.",
  },
  "itil-foundation": {
    title: "ITIL Foundation Version 5 Training & Certification | KOMBAN",
    description:
      "Join ITIL Foundation Version 5 training with KOMBAN. Learn digital product and service management through instructor-led training and prepare for PeopleCert certification.",
  },
  "itil-foundation-chennai": {
    title: "ITIL Foundation Training in Chennai – Version 5 | KOMBAN",
    description:
      "Join ITIL Foundation Version 5 training in Chennai with KOMBAN. Learn ITIL concepts through instructor-led classroom, online and hybrid training with PeopleCert exam preparation.",
  },
  "itil-foundation-2": {
    title: "ITIL Foundation Bridge (Version 5) Training & Certification | KOMBAN",
    description:
      "Upgrade from ITIL 4 with KOMBAN's ITIL Foundation Bridge (Version 5) course. Check eligibility, exam details, fees and PeopleCert support.",
  },
  "itil-foundation-2-chennai": {
    title: "ITIL Foundation Bridge Training in Chennai | KOMBAN",
    description:
      "ITIL Foundation Bridge Course (Version 5) training in Chennai with live instructor-led sessions, PeopleCert exam voucher included, syllabus coverage, learner reviews and exam preparation.",
  },
  "itil-ai-governance-v5": {
    title: "ITIL AI Governance Training | KOMBAN",
    description:
      "Learn AI governance within the ITIL framework through training covering accountability, risk, transparency, compliance and responsible AI practices.",
  },
  "itil-ai-governance-v5-chennai": {
    title: "ITIL AI Governance Training in Chennai | KOMBAN",
    description:
      "ITIL AI Governance training in Chennai with live instructor-led sessions, PeopleCert exam voucher included, syllabus coverage, learner reviews and exam preparation.",
  },
  "certified-ai-governance-officer-caigo-chennai": {
    title: "Certified AI Governance Officer (CAIGO) Training in Chennai | KOMBAN",
    description:
      "Certified AI Governance Officer (CAIGO) training in Chennai with live instructor-led sessions, exam support included, syllabus coverage, learner reviews and exam preparation.",
  },
  "certified-ai-risk-officer-cairo-chennai": {
    title: "Certified AI Risk Officer (CAIRO) Training in Chennai | KOMBAN",
    description:
      "Certified AI Risk Officer (CAIRO) training in Chennai with live instructor-led sessions, exam support included, syllabus coverage, learner reviews and exam preparation.",
  },
  "certified-ai-security-officer-caiso-chennai": {
    title: "Certified AI Security Officer (CAISO) Training in Chennai | KOMBAN",
    description:
      "Certified AI Security Officer (CAISO) training in Chennai with live instructor-led sessions, exam support included, syllabus coverage, learner reviews and exam preparation.",
  },
  "certified-chief-artificial-intelligence-officer-ccaio-chennai": {
    title: "Certified Chief Artificial Intelligence Officer (CCAIO) Training in Chennai | KOMBAN",
    description:
      "Certified Chief Artificial Intelligence Officer (CCAIO) training in Chennai with live instructor-led sessions, exam support included, syllabus coverage, learner reviews and exam preparation.",
  },
  "certified-data-protection-engineer-cdpe-chennai": {
    title: "Certified Data Protection Engineer (CDPE) Training in Chennai | KOMBAN",
    description:
      "Certified Data Protection Engineer (CDPE) training in Chennai with live instructor-led sessions, exam support included, syllabus coverage, learner reviews and exam preparation.",
  },
  "certified-scrum-master-csm-chennai": {
    title: "Scrum Master Training in Chennai | CSM Certification – KOMBAN",
    description:
      "Join Certified ScrumMaster (CSM®) training in Chennai with KOMBAN. Learn Scrum roles, events and facilitation through 16-hour instructor-led training.",
  },
  "certified-blockchain-security-professional-chennai": {
    title: "Certified Blockchain Security Professional Training in Chennai | KOMBAN",
    description:
      "Certified Blockchain Security Professional training in Chennai with live instructor-led sessions, exam support included, syllabus coverage, learner reviews and exam preparation.",
  },
  "iso-9001-foundation-chennai": {
    title: "ISO 9001 Foundation Training in Chennai | KOMBAN",
    description:
      "ISO 9001 Foundation training in Chennai with live instructor-led sessions, exam support included, syllabus coverage, learner reviews and exam preparation.",
  },
  "itil-4-specialist-cai-chennai": {
    title: "ITIL® 4 Specialist: Collaborate, Assure and Improve Training in Chennai | KOMBAN",
    description:
      "ITIL® 4 Specialist: Collaborate, Assure and Improve training in Chennai with live instructor-led sessions, exam support included, syllabus coverage, learner reviews and exam preparation.",
  },
  "itil-4-specialist-msf-chennai": {
    title: "ITIL® 4 Specialist: Monitor, Support and Fulfil Training in Chennai | KOMBAN",
    description:
      "ITIL® 4 Specialist: Monitor, Support and Fulfil training in Chennai with live instructor-led sessions, exam support included, syllabus coverage, learner reviews and exam preparation.",
  },
  "itil-4-specialist-pic-chennai": {
    title: "ITIL® 4 Specialist: Plan, Implement and Control Training in Chennai | KOMBAN",
    description:
      "ITIL® 4 Specialist: Plan, Implement and Control training in Chennai with live instructor-led sessions, exam support included, syllabus coverage, learner reviews and exam preparation.",
  },
  "itil-product-v5-chennai": {
    title: "ITIL® Product Training in Chennai | KOMBAN",
    description:
      "ITIL® Product training in Chennai with live instructor-led sessions, exam support included, syllabus coverage, learner reviews and exam preparation.",
  },
  "itil-strategy-v5-chennai": {
    title: "ITIL® Strategy Training in Chennai | KOMBAN",
    description:
      "ITIL® Strategy training in Chennai with live instructor-led sessions, exam support included, syllabus coverage, learner reviews and exam preparation.",
  },
  "itil-transformation-v5-chennai": {
    title: "ITIL® Transformation Training in Chennai | KOMBAN",
    description:
      "ITIL® Transformation training in Chennai with live instructor-led sessions, exam support included, syllabus coverage, learner reviews and exam preparation.",
  },
  "prince2-agile-foundation-chennai": {
    title: "PRINCE2 Agile Foundation Training in Chennai | KOMBAN",
    description:
      "PRINCE2 Agile Foundation training in Chennai with live instructor-led sessions, exam support included, syllabus coverage, learner reviews and exam preparation.",
  },
  "prince2-practitioner-chennai": {
    title: "PRINCE2® Practitioner Training in Chennai | KOMBAN",
    description:
      "PRINCE2® Practitioner training in Chennai with live instructor-led sessions, exam support included, syllabus coverage, learner reviews and exam preparation.",
  },
  "professional-scrum-master-i-psm-i-chennai": {
    title: "PSM I Training in Chennai | 2-Day Course | KOMBAN",
    description:
      "Join KOMBAN's 2-day PSM I training in Chennai. Learn Scrum accountabilities, events and artifacts through instructor-led sessions and exam preparation.",
  },
  "professional-scrum-master-i-psm-i-bengaluru": {
    title: "PSM I Training in Bengaluru | 2-Day Course | KOMBAN",
    description:
      "Join KOMBAN's 2-day PSM I training in Bengaluru. Learn Scrum principles, team accountabilities and exam preparation online or at your office.",
  },
  "professional-scrum-master-i-psm-i-kochi": {
    title: "PSM I Training in Kochi | 2-Day Course | KOMBAN",
    description:
      "Join KOMBAN's 2-day PSM I training in Kochi. Learn Scrum accountabilities, events and artifacts through instructor-led sessions and exam preparation.",
  },
  "professional-scrum-master-i-psm-i-pune": {
    title: "PSM I Training in Pune | 2-Day Course | KOMBAN",
    description:
      "Join KOMBAN's 2-day PSM I training in Pune. Learn Scrum accountabilities, events and artifacts through instructor-led sessions and exam preparation.",
  },
  "professional-scrum-master-advanced-psm-a-chennai": {
    title: "Professional Scrum Master – Advanced (PSM-A) Training in Chennai | KOMBAN",
    description:
      "Professional Scrum Master – Advanced (PSM-A) training in Chennai with live instructor-led sessions, exam support included, syllabus coverage, learner reviews and exam preparation.",
  },
  "professional-scrum-product-owner-advanced-pspo-a-chennai": {
    title: "Professional Scrum Product Owner – Advanced (PSPO-A) Training in Chennai | KOMBAN",
    description:
      "Professional Scrum Product Owner – Advanced (PSPO-A) training in Chennai with live instructor-led sessions, exam support included, syllabus coverage, learner reviews and exam preparation.",
  },
  "professional-scrum-product-owner-i-pspo-i-chennai": {
    title: "Professional Scrum Product Owner I (PSPO I) Training in Chennai | KOMBAN",
    description:
      "Professional Scrum Product Owner I (PSPO I) training in Chennai with live instructor-led sessions, exam support included, syllabus coverage, learner reviews and exam preparation.",
  },
  "certified-devsecops-professional": {
    title: "Certified DevSecOps Professional | KOMBAN Consulting",
    description:
      "Earn Certified DevSecOps Professional with KOMBAN. Master secure coding, CI/CD security, automation, container security, and continuous monitoring.",
  },
  "certified-chief-risk-officer-ccro": {
    title: "Certified Chief Risk Officer (CCRO) | KOMBAN Consulting",
    description:
      "Advance with Certified Chief Risk Officer (CCRO) training. Master enterprise risk frameworks, governance, threat evaluation, and executive reporting.",
  },
  "certified-blockchain-security-professional": {
    title: "Certified Blockchain Security Professional | KOMBAN Consulting",
    description:
      "Become a Certified Blockchain Security Professional with KOMBAN. Learn smart contract security, attack vectors, cryptography, and digital asset protection.",
  },
  "prince2-agile-practitioner": {
    title: "PRINCE2 Agile Practitioner | KOMBAN Consulting",
    description:
      "Master PRINCE2 Agile Practitioner with KOMBAN. Tailor Agile practices within structured project governance, lead teams, and deliver value-driven outcomes.",
  },
  "prince2-agile-foundation": {
    title: "PRINCE2 Agile Foundation | KOMBAN Consulting",
    description:
      "Learn PRINCE2 Agile Foundation with KOMBAN. Combine structured project governance with Agile flexibility, iterative delivery, and risk management.",
  },
  "deep-learning": {
    title: "Deep Learning | KOMBAN Consulting",
    description:
      "Explore Deep Learning with KOMBAN Consulting. Master neural networks, CNNs, RNNs, backpropagation, and model evaluation for AI and automation.",
  },
  "nextgen-ai-engineering": {
    title: "Nextgen AI Engineering Program | Agentic AI Training | KOMBAN",
    description:
      "Join KOMBAN’s Nextgen AI Engineering Program — a 32-hour, 4-day hands-on Agentic AI course with weekend and weekday batches and a KOMBAN Group certificate of completion.",
  },
  "iso-9001-lead-auditor": {
    title: "ISO 9001 Lead Auditor | KOMBAN Consulting",
    description:
      "Gain ISO 9001 Lead Auditor skills with KOMBAN. Learn to plan and lead QMS audits, evaluate evidence, report nonconformities, and ensure compliance.",
  },
  "devops-foundation": {
    title: "DevOps Foundation | KOMBAN Consulting",
    description:
      "Build DevOps Foundation skills with KOMBAN Consulting. Learn DevOps culture, CI/CD, automation, Agile principles, and monitoring for reliable delivery.",
  },
  "iso-9001-internal-auditor": {
    title: "ISO 9001 Internal Auditor | KOMBAN Consulting",
    description:
      "Train as an ISO 9001 Internal Auditor with KOMBAN. Plan QMS audits, review documentation, gather evidence, and report findings for continual improvement.",
  },
  "certified-scrum-product-owner-cspo": {
    title: "CERTIFIED SCRUM PRODUCT OWNER (CSPO) | KOMBAN Consulting",
    description:
      "Earn Certified Scrum Product Owner (CSPO) with KOMBAN. Master backlog management, prioritization, stakeholder collaboration, and value maximization.",
  },
  "certified-third-party-security-manager-ctpsm": {
    title: "Certified Third Party Security Manager (CTPSM) | KOMBAN Consulting",
    description:
      "Become a Certified Third Party Security Manager (CTPSM) with KOMBAN. Master vendor risk assessments, supply chain security, and ongoing compliance.",
  },
  "iso-9001-lead-implementer": {
    title: "ISO 9001 Lead Implementer | KOMBAN Consulting",
    description:
      "Master ISO 9001 Lead Implementer with KOMBAN. Learn to establish, manage, and improve a QMS, address risks, and prepare for certification audits.",
  },
  "iso-9001-foundation": {
    title: "ISO 9001 Foundation | KOMBAN Consulting",
    description:
      "Learn ISO 9001 Foundation with KOMBAN Consulting. Understand QMS principles, process-based approaches, risk-based thinking, and continual improvement.",
  },
  "iso-iec-20000-lead-auditor": {
    title: "ISO/IEC 20000 Lead Auditor | KOMBAN Consulting",
    description:
      "Advance with ISO/IEC 20000 Lead Auditor training at KOMBAN. Lead IT Service Management audits, evaluate evidence, and ensure service compliance.",
  },
  "devsecops-foundation": {
    title: "DevSecOps Foundation | KOMBAN Consulting",
    description:
      "Learn DevSecOps Foundation with KOMBAN Consulting. Integrate security into DevOps via automation, risk management, app security, and monitoring.",
  },
  "certified-business-information-security-officer-cbiso": {
    title: "Certified Business Information Security Officer (CBISO) | KOMBAN Consulting",
    description:
      "Earn Certified Business Information Security Officer (CBISO) with KOMBAN. Align infosec with business goals, manage risks, and strengthen governance.",
  },
  "sre-practitioner": {
    title: "SRE Practitioner | KOMBAN Consulting",
    description:
      "Master SRE Practitioner with KOMBAN Consulting. Design SLOs, manage error budgets, reduce toil, and boost observability for reliable IT services.",
  },
  "itil-4-specialist-msf": {
    title: "ITIL® 4 Specialist: Monitor, Support and Fulfil | KOMBAN Consulting",
    description:
      "Master ITIL 4 Specialist: Monitor, Support & Fulfil with KOMBAN. Strengthen incident, problem, service desk, and request management practices.",
  },
  "iso-22301-bcms-internal-auditor": {
    title: "ISO 22301 BCMS Internal Auditor | KOMBAN Consulting",
    description:
      "Train as an ISO 22301 BCMS Internal Auditor with KOMBAN. Plan audits, review continuity plans, evaluate evidence, and boost business resilience.",
  },
  "certified-ai-security-officer-caiso": {
    title: "Certified AI Security Officer (CAISO) | KOMBAN Consulting",
    description:
      "Become a Certified AI Security Officer (CAISO) with KOMBAN. Protect AI systems, manage AI-specific threats, and strengthen AI lifecycle security.",
  },
  "devops-leader": {
    title: "DevOps Leader | KOMBAN Consulting",
    description:
      "Develop DevOps Leader skills with KOMBAN Consulting. Master value stream management, cultural transformation, and leadership for modern delivery.",
  },
  "cobit-5-implementation": {
    title: "COBIT 5 Implementation | KOMBAN Consulting",
    description:
      "Master COBIT 5 Implementation with KOMBAN Consulting. Establish and sustain effective IT governance, align with business goals, and deliver value.",
  },
  "machine-learning": {
    title: "Machine Learning | KOMBAN Consulting",
    description:
      "Learn Machine Learning with KOMBAN Consulting. Master supervised and unsupervised learning, regression, classification, clustering, and evaluation.",
  },
  "itil-4-specialist-pic": {
    title: "ITIL® 4 Specialist: Plan, Implement and Control | KOMBAN Consulting",
    description:
      "Earn ITIL 4 Specialist: Plan, Implement & Control with KOMBAN. Manage IT changes, releases, configurations, and assets to keep services stable.",
  },
  "iso-iec-20000-lead-implementer": {
    title: "ISO/IEC 20000 Lead Implementer | KOMBAN Consulting",
    description:
      "Master ISO/IEC 20000 Lead Implementer with KOMBAN. Establish, manage, and improve an IT Service Management System and prepare for certification.",
  },
  "certified-information-security-officer-ciso": {
    title: "Certified Information Security Officer (CISO) | KOMBAN Consulting",
    description:
      "Become a Certified Information Security Officer (CISO) with KOMBAN. Lead security governance, manage cyber risks, and protect critical assets.",
  },
  "iso-iec-27001-isms-lead-auditor": {
    title: "ISO/IEC 27001 ISMS – Lead Auditor | KOMBAN Consulting",
    description:
      "Advance with ISO/IEC 27001 ISMS Lead Auditor training at KOMBAN. Plan, lead, and report ISMS audits and evaluate conformity with ISO 27001.",
  },
  "iso-iec-27001-isms-internal-auditor": {
    title: "ISO/IEC 27001 ISMS – Internal Auditor | KOMBAN Consulting",
    description:
      "Build ISO/IEC 27001 ISMS Internal Auditor skills with KOMBAN. Plan internal audits, gather evidence, evaluate compliance, and drive improvement.",
  },
  "itil-strategy-v5": {
    title: "ITIL Strategy (Version 5) Course & Certification | KOMBAN",
    description:
      "Join ITIL Strategy (Version 5) training with KOMBAN. Learn digital strategy, strategic alignment, AI governance and execution with exam-focused guidance.",
  },
  "iso-iec-20000-foundation": {
    title: "ISO/IEC 20000 Foundation | KOMBAN Consulting",
    description:
      "Learn ISO/IEC 20000 Foundation with KOMBAN Consulting. Understand IT Service Management Systems, core processes, risk, and continual improvement.",
  },
  "data-science": {
    title: "Data Science | KOMBAN Consulting",
    description:
      "Explore Data Science with KOMBAN Consulting. Learn data collection, cleaning, statistical analysis, visualization, and predictive analytics.",
  },
  "site-reliability-engineer": {
    title: "SRE Foundation | KOMBAN Consulting",
    description:
      "Learn SRE Foundation with KOMBAN Consulting. Master SLIs, SLOs, error budgets, toil reduction, automation, and observability for reliable services.",
  },
  "iso-iec-42001-aims-internal-auditor": {
    title: "ISO/IEC 42001 AIMS – Internal Auditor | KOMBAN Consulting",
    description:
      "Train as an ISO/IEC 42001 AIMS Internal Auditor with KOMBAN. Plan audits, evaluate AI management systems, and support responsible AI governance.",
  },
  "cobit-5-assessor": {
    title: "COBIT 5 Assessor | KOMBAN Consulting",
    description:
      "Master COBIT 5 Assessor with KOMBAN Consulting. Evaluate IT process capability using PAM, gather evidence, and identify governance improvements.",
  },
  "certified-cybersecurity-framework-professional-ccfp": {
    title: "Certified Cybersecurity Framework Professional (CCFP) | KOMBAN Consulting",
    description:
      "Earn Certified Cybersecurity Framework Professional (CCFP) with KOMBAN. Implement, assess, and improve enterprise cybersecurity frameworks.",
  },
  "professional-scrum-master-advanced-psm-a": {
    title: "PROFESSIONAL SCRUM MASTER – ADVANCED (PSM-A) | KOMBAN Consulting",
    description:
      "Advance with Professional Scrum Master (PSM-A) training at KOMBAN. Master servant leadership, team coaching, and organizational agility.",
  },
  "data-science-with-python": {
    title: "Data Science with Python | KOMBAN Consulting",
    description:
      "Learn Data Science with Python at KOMBAN Consulting. Master NumPy, Pandas, data cleaning, visualization, and introductory machine learning.",
  },
  "certified-data-protection-engineer-cdpe": {
    title: "Certified Data Protection Engineer (CDPE) | KOMBAN Consulting",
    description:
      "Become a Certified Data Protection Engineer (CDPE) with KOMBAN. Master data lifecycle security, encryption, access controls, and privacy compliance.",
  },
  "professional-scrum-product-owner-advanced-pspo-a": {
    title: "Professional Scrum Product Owner – Advanced (PSPO-A) | KOMBAN Consulting",
    description:
      "Advance with Professional Scrum Product Owner (PSPO-A) at KOMBAN. Master product strategy, stakeholder alignment, and evidence-based decisions.",
  },
  "professional-scrum-master-i-psm-i": {
    title: "Professional Scrum Master I (PSM I) Training | KOMBAN",
    description:
      "Join KOMBAN's 2-day PSM I training. Learn Scrum accountabilities, events and artifacts through practical sessions and assessment preparation. Enquire today.",
  },
  "six-sigma-black-belt-iassc": {
    title: "Six Sigma Black Belt – IASSC | KOMBAN Consulting",
    description:
      "Earn Six Sigma Black Belt (IASSC) with KOMBAN Consulting. Master advanced DMAIC, statistical analysis, Lean Six Sigma, and process optimization.",
  },
  "iso-iec-27001-isms-foundation": {
    title: "ISO/IEC 27001 ISMS – Foundation | KOMBAN Consulting",
    description:
      "Build ISO/IEC 27001 ISMS Foundation skills with KOMBAN. Learn core information security concepts, requirements, and risk management basics.",
  },
  "cobit-5-foundation": {
    title: "COBIT 5 Foundation | KOMBAN Consulting",
    description:
      "Learn COBIT 5 Foundation with KOMBAN Consulting. Understand IT governance principles, process models, risk management, and business-IT alignment.",
  },
  "itil-product-v5": {
    title: "ITIL Product (Version 5) Training & Certification | KOMBAN",
    description:
      "Prepare for the ITIL Product (Version 5) certification with instructor-led training. Learn digital product lifecycle management with KOMBAN.",
  },
  "iso-22301-business-continuity-management-system-bcms-foundation": {
    title: "ISO 22301 Business Continuity Management System (BCMS) Foundation | KOMBAN Consulting",
    description:
      "Learn ISO 22301 BCMS Foundation with KOMBAN Consulting. Understand business continuity principles, risk assessment, and resilience strategies.",
  },
  "iso-22301-bcms-lead-implementer": {
    title: "ISO 22301 BCMS Lead Implementer | KOMBAN Consulting",
    description:
      "Master ISO 22301 BCMS Lead Implementer with KOMBAN. Conduct business impact analysis, build recovery plans, and prepare for certification audits.",
  },
  "prince2-foundation-hyderabad": {
    title: "PRINCE2 Foundation Training in Hyderabad | KOMBAN",
    description:
      "PRINCE2 Foundation training in Hyderabad with live instructor-led sessions, PeopleCert exam voucher included, syllabus coverage, learner reviews and exam preparation.",
  },
  "prince2-practitioner-hyderabad": {
    title: "PRINCE2 Practitioner Training in Hyderabad | KOMBAN",
    description:
      "PRINCE2 Practitioner training in Hyderabad with live instructor-led sessions, exam support included, syllabus coverage, learner reviews and exam preparation.",
  },
  "prince2-practitioner-bengaluru": {
    title: "PRINCE2 Practitioner Training in Bengaluru | KOMBAN",
    description:
      "Get PRINCE2 Practitioner training in Bengaluru with KOMBAN. Learn to apply PRINCE2 Version 7, manage project risks and prepare for the PeopleCert exam.",
  },
  "prince2-practitioner-pune": {
    title: "PRINCE2 Practitioner Training in Pune | KOMBAN",
    description:
      "Prepare for PRINCE2 Practitioner certification with KOMBAN's 2-day training in Pune. Learn to apply PRINCE2 Version 7 and prepare for the PeopleCert exam.",
  },
  "prince2-practitioner-kochi": {
    title: "PRINCE2 Practitioner Training in Kochi | KOMBAN",
    description:
      "Prepare for the PRINCE2 Practitioner exam with 2-day training in Kochi. Learn project governance, risk management and how to tailor PRINCE2 Version 7.",
  },
  "itil-foundation-hyderabad": {
    title: "ITIL Foundation Training in Hyderabad – Version 5 | KOMBAN",
    description:
      "Get ITIL Foundation Version 5 training for Hyderabad professionals with KOMBAN. Prepare for PeopleCert certification through instructor-led online training, exam preparation and flexible learning options.",
  },
  "itil-foundation-pune": {
    title: "ITIL Foundation Version 5 Training in Pune | KOMBAN",
    description:
      "Explore ITIL Foundation Version 5 training in Pune with KOMBAN. Learn the ITIL syllabus, exam details, course fees and available training options.",
  },
  "itil-foundation-kochi": {
    title: "ITIL Foundation Version 5 Training in Kochi | KOMBAN",
    description:
      "Explore ITIL Foundation Version 5 training in Kochi with KOMBAN. Learn the syllabus, certification exam details, course fees and available training options.",
  },
  "itil-foundation-bengaluru": {
    title: "ITIL Foundation Version 5 Training in Bengaluru | KOMBAN",
    description:
      "Explore ITIL Foundation Version 5 training in Bengaluru with KOMBAN. Learn the syllabus, exam details, course fees and online, classroom or hybrid options.",
  },
  "itil-ai-governance-v5-bengaluru": {
    title: "ITIL AI Governance Training in Bengaluru | KOMBAN",
    description:
      "Join ITIL AI Governance (Version 5) training in Bengaluru with KOMBAN. Learn responsible AI governance, risk management and prepare for the PeopleCert exam.",
  },
  "itil-ai-governance-v5-pune": {
    title: "ITIL AI Governance Training in Pune | Version 5 – KOMBAN",
    description:
      "Join ITIL AI Governance (Version 5) training in Pune with KOMBAN. Learn responsible AI governance, risk management and prepare for the PeopleCert certification exam.",
  },
  "itil-ai-governance-v5-kochi": {
    title: "ITIL AI Governance Training in Kochi | KOMBAN",
    description:
      "Join ITIL AI Governance (Version 5) training in Kochi with KOMBAN. Learn responsible AI governance, risk management and prepare for the PeopleCert exam.",
  },
  "itil-foundation-2-hyderabad": {
    title: "ITIL Foundation Bridge Training in Hyderabad | KOMBAN",
    description:
      "ITIL Foundation Bridge Course (Version 5) training in Hyderabad with live instructor-led sessions, PeopleCert exam voucher included, syllabus coverage, learner reviews and exam preparation.",
  },
  "itil-ai-governance-v5-hyderabad": {
    title: "ITIL AI Governance (Version 5) Training in Hyderabad | KOMBAN",
    description:
      "ITIL® AI Governance (Version 5) training in Hyderabad with live instructor-led sessions, PeopleCert exam voucher included, AI governance models, syllabus coverage and exam preparation.",
  },
  "itil-4-specialist-cai-hyderabad": {
    title: "ITIL® 4 Specialist: Collaborate, Assure and Improve Training in Hyderabad | KOMBAN",
    description:
      "ITIL® 4 Specialist: Collaborate, Assure and Improve training in Hyderabad with live instructor-led sessions, exam support included, syllabus coverage, learner reviews and exam preparation.",
  },
  "itil-4-specialist-pic-hyderabad": {
    title: "ITIL® 4 Specialist: Plan, Implement and Control Training in Hyderabad | KOMBAN",
    description:
      "ITIL® 4 Specialist: Plan, Implement and Control training in Hyderabad with live instructor-led sessions, exam support included, syllabus coverage, learner reviews and exam preparation.",
  },
};
export const blogIndexSeo: SeoEntry = {
  title: "Thought Leadership | Cybersecurity, Compliance & Certification | KOMBAN",
  description:
    "Explore KOMBAN thought leadership on cybersecurity, compliance, professional certification, governance and management systems for organisations and professionals.",
};

export const blogPostSeo: Record<string, SeoEntry> = {
  "scrum-master-roles-and-responsibilities": {
    title: "Scrum Master Roles and Responsibilities: Duties & Skills | KOMBAN",
    description:
      "Learn Scrum Master roles and responsibilities, daily duties, essential skills and practical examples. Understand how Scrum Masters improve team effectiveness.",
  },
  "itil-service-level-management": {
    title: "ITIL Service Level Management: Process, SLAs & KPIs | KOMBAN",
    description:
      "Understand ITIL Service Level Management, including SLA agreements, processes, KPIs, examples and best practices for improving IT service delivery.",
  },
  "prince2-certification-cost-india": {
    title: "PRINCE2 Certification Cost in India: Exam & Training Fees | KOMBAN",
    description:
      "Explore PRINCE2 certification costs in India, including Foundation and Practitioner exam fees, training charges, exam vouchers and course packages.",
  },
  "preparing-for-the-itil-exam-and-itil-based-roles": {
    title: "Preparing for the ITIL Exam and ITIL-Based Roles | KOMBAN",
    description:
      "Prepare for the ITIL exam and ITIL-based roles with practical study tips, common job profiles, interview sample answers and a final checklist.",
  },
  "what-is-itil-version-5-importance-principles-ai-certification-benefits": {
    title: "What Is ITIL Version 5? Benefits, Principles & AI | KOMBAN",
    description:
      "Understand ITIL Version 5, its importance, key principles, AI fit and certification benefits — plus how to attain ITIL Foundation (Version 5).",
  },
  "cybersecurity-compliance-essential-regulations-by-industry": {
    title: "Cybersecurity Compliance Regulations by Industry | KOMBAN",
    description:
      "Explore cybersecurity compliance regulations by industry and learn how organisations can identify obligations, protect information and manage regulatory risk.",
  },
};

export const trainingCalendarSeo: SeoEntry = {
  title: "Upcoming Training Calendar | Certification Courses | KOMBAN",
  description:
    "View upcoming KOMBAN certification training sessions, check dates and delivery options, and contact the team to confirm your preferred course.",
};

export const aboutSeo: SeoEntry = {
  title: "About Us | Who We Are | KOMBAN Consulting",
  description:
    "Learn about KOMBAN Consulting — over a decade of training across India and the UAE, Training Needs Analysis support, and consulting for ISO, compliance and organisational capability.",
};

export const privacySeo: SeoEntry = {
  title: "Privacy Policy | KOMBAN Consulting",
  description:
    "Read KOMBAN Consulting's privacy policy to learn how personal information is collected, used, stored and protected when you use our website or services.",
};

export const termsSeo: SeoEntry = {
  title: "Terms and Conditions | KOMBAN Consulting",
  description:
    "Review KOMBAN Consulting terms and conditions for website access, permitted use, service information, user responsibilities and other applicable terms.",
};

/** Full document title, without the site-wide title template. */
export function seoMetadata(entry: SeoEntry, path: string): Metadata {
  const canonical = absoluteUrl(path);
  return {
    title: { absolute: entry.title },
    description: entry.description,
    alternates: { canonical },
    openGraph: {
      title: entry.title,
      description: entry.description,
      url: canonical,
    },
    twitter: {
      title: entry.title,
      description: entry.description,
    },
  };
}
