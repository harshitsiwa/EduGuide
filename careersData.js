export const careersData = {
  science: [
    {
      id: "ai-engineer",
      title: "AI & Machine Learning Engineer",
      stream: "Science",
      description: "Design and implement AI algorithms, neural network models, and intelligent automated systems.",
      skills: ["Python", "TensorFlow / PyTorch", "Linear Algebra & Calculus", "Data Pipelines & SQL", "MLOps"],
      certifications: ["Google Professional ML Engineer", "Microsoft Certified: Azure AI Engineer", "DeepLearning.AI Specialization"],
      salaryGrowth: [
        { year: "0-2 Yrs (Entry)", salary: 8 },
        { year: "3-5 Yrs (Mid)", salary: 18 },
        { year: "6-9 Yrs (Senior)", salary: 38 },
        { year: "10+ Yrs (Lead)", salary: 65 }
      ],
      roadmap: [
        { id: 1, stage: "Class 11 & 12 Subjects", title: "Core Science Fundamentals", desc: "Focus heavily on Mathematics, Physics, and Computer Science electives." },
        { id: 2, stage: "College / Degree", title: "B.Tech/B.Sc in CS or Data Science", desc: "Engage in data structures, algorithms, linear algebra, probability, and database structures." },
        { id: 3, stage: "Skills & Specialization", title: "Master Machine Learning Tools", desc: "Learn Python, regression, classification, clustering, deep learning (neural nets), and PyTorch." },
        { id: 4, stage: "Internship & Portfolio", title: "Open Source & Kaggle Trials", desc: "Build custom AI models, publish on GitHub, compete in Kaggle hackathons, and secure an internship." },
        { id: 5, stage: "Job Placement", title: "Junior ML Engineer", desc: "Land a role automating pipelines, model fine-tuning, and writing API endpoints." },
        { id: 6, stage: "Career Growth", title: "AI Research Lead / Architect", desc: "Manage engineering divisions, design custom model architectures, and lead AI innovations." }
      ]
    },
    {
      id: "data-scientist",
      title: "Data Scientist",
      stream: "Science",
      description: "Analyze raw complex datasets to discover key business trends and design predictive models.",
      skills: ["R & Python", "Statistical Modeling", "Power BI / Tableau", "Machine Learning", "Big Data (Spark)"],
      certifications: ["Google Professional Data Analyst", "IBM Data Science Professional Certificate"],
      salaryGrowth: [
        { year: "0-2 Yrs (Entry)", salary: 7 },
        { year: "3-5 Yrs (Mid)", salary: 14 },
        { year: "6-9 Yrs (Senior)", salary: 28 },
        { year: "10+ Yrs (Lead)", salary: 48 }
      ],
      roadmap: [
        { id: 1, stage: "Class 11 & 12 Subjects", title: "Math & Statistics Core", desc: "Excel in Mathematics, Statistics, and Informatics Practices." },
        { id: 2, stage: "College / Degree", title: "B.Stat, B.Sc Math/CS, or B.Tech", desc: "Obtain a solid foundation in statistics, modeling, database programming, and linear regression." },
        { id: 3, stage: "Skills & Specialization", title: "Master Visualization & SQL", desc: "Hone SQL skills, learn advanced dashboard tools (Tableau, PowerBI), and learn Python packages (Pandas, Seaborn)." },
        { id: 4, stage: "Internship & Portfolio", title: "Data Wrangling Capstones", desc: "Work on scraping dirty public datasets, cleaning them, drawing visual inferences, and publishing findings." },
        { id: 5, stage: "Job Placement", title: "Junior Data Analyst / Scientist", desc: "Translate raw analytical requests from product teams into clean dashboards and models." },
        { id: 6, stage: "Career Growth", title: "Chief Data Officer (CDO)", desc: "Direct enterprise data strategy, build cross-department analytics infrastructures, and optimize data governance." }
      ]
    }
  ],
  commerce: [
    {
      id: "investment-banker",
      title: "Investment Banker",
      stream: "Commerce",
      description: "Advise organizations on capital raising, mergers and acquisitions, valuation modeling, and market investments.",
      skills: ["Financial Modeling", "Corporate Finance", "Valuation (DCF)", "Excel Power-User", "Deal Structuring"],
      certifications: ["CFA (Chartered Financial Analyst)", "Financial Risk Manager (FRM)", "Investment Banking Certification"],
      salaryGrowth: [
        { year: "0-2 Yrs (Entry)", salary: 10 },
        { year: "3-5 Yrs (Mid)", salary: 22 },
        { year: "6-9 Yrs (Senior)", salary: 45 },
        { year: "10+ Yrs (Lead)", salary: 80 }
      ],
      roadmap: [
        { id: 1, stage: "Class 11 & 12 Subjects", title: "Commerce with Applied Math", desc: "Develop advanced skills in Accountancy, Business Studies, and Mathematics." },
        { id: 2, stage: "College / Degree", title: "B.Com (Hons) / BBA Finance", desc: "Focus on corporate finance, accounting rules, macroeconomics, and statistical analysis." },
        { id: 3, stage: "Skills & Specialization", title: "Financial Modeling Mastery", desc: "Build advanced three-statement Excel models, learn DCF and LBO valuations, and follow global mergers." },
        { id: 4, stage: "Internship & Portfolio", title: "Boutique Bank Internships", desc: "Secure internships at boutique M&A advisory houses or private equity firms. Prepare high-quality deal pitch books." },
        { id: 5, stage: "Job Placement", title: "Investment Banking Analyst", desc: "Execute valuation models, draft pitch materials, and perform comprehensive industry/market audits." },
        { id: 6, stage: "Career Growth", title: "Managing Director (MD)", desc: "Lead deal sourcing, maintain client relationships with CEOs, and close high-value corporate deals." }
      ]
    },
    {
      id: "chartered-accountant",
      title: "Chartered Accountant (CA)",
      stream: "Commerce",
      description: "Manage accounting, tax filings, financial audits, and regulatory compliance for corporate entities and individuals.",
      skills: ["Tax Laws", "Statutory Auditing", "IFRS & GAAP Accounting", "Financial Advisory", "SAP ERP"],
      certifications: ["ICA Member", "ACCA (Association of Chartered Certified Accountants)"],
      salaryGrowth: [
        { year: "0-2 Yrs (Entry)", salary: 8 },
        { year: "3-5 Yrs (Mid)", salary: 15 },
        { year: "6-9 Yrs (Senior)", salary: 26 },
        { year: "10+ Yrs (Lead)", salary: 50 }
      ],
      roadmap: [
        { id: 1, stage: "Class 11 & 12 Subjects", title: "High-Grade Accountancy", desc: "Develop outstanding speed and clarity in double-entry bookkeeping, tax, and commercial laws." },
        { id: 2, stage: "CA Foundation", title: "Clear First Tier CA Exam", desc: "Register with the Professional Institute and pass accounting, mercantile law, and quantitative exams." },
        { id: 3, stage: "CA Intermediate & Articleship", title: "3 Years Practical Training", desc: "Pass Intermediate levels and undergo mandatory articleship training under a certified practicing CA firm." },
        { id: 4, stage: "CA Final Exam", title: "Pass final rigorous assessment", desc: "Qualify deep advanced financial reporting, strategic cost management, and corporate audit certifications." },
        { id: 5, stage: "Job Placement", title: "Financial Controller / Internal Auditor", desc: "Oversee tax strategy, handle internal audit queries, and compile quarterly statements." },
        { id: 6, stage: "Career Growth", title: "Chief Financial Officer (CFO) / CA Firm Partner", desc: "Direct overall financial health, approve commercial budgets, or expand a global chartered firm partnership." }
      ]
    }
  ],
  humanities: [
    {
      id: "ux-designer",
      title: "UI / UX Designer",
      stream: "Humanities",
      description: "Craft highly intuitive, beautiful, and accessible user flows and UI mockups for web and mobile interfaces.",
      skills: ["Figma / Adobe XD", "User Research", "Wireframing & Prototyping", "Information Architecture", "Design Systems"],
      certifications: ["Google UX Design Certificate", "Interaction Design Foundation (IxDF) Certification"],
      salaryGrowth: [
        { year: "0-2 Yrs (Entry)", salary: 6 },
        { year: "3-5 Yrs (Mid)", salary: 12 },
        { year: "6-9 Yrs (Senior)", salary: 24 },
        { year: "10+ Yrs (Lead)", salary: 45 }
      ],
      roadmap: [
        { id: 1, stage: "Class 11 & 12 Subjects", title: "Creative & Cultural Focus", desc: "Study Psychology, Fine Arts, Design Electives, and English Literature." },
        { id: 2, stage: "College / Degree", title: "B.Des in Communication / Psychology Degree", desc: "Explore human behavior, visual layout principles, typography, grid layouts, and color psychology." },
        { id: 3, stage: "Skills & Specialization", title: "Figma Mastery & Prototyping", desc: "Master auto-layouts in Figma, learn advanced UI animations, and practice conducting user research interviews." },
        { id: 4, stage: "Internship & Portfolio", title: "Real-world Project Case Studies", desc: "Publish at least 3 comprehensive UX case studies outlining: Problem, User Persona, Iterations, and Final Screens." },
        { id: 5, stage: "Job Placement", title: "Junior UI/UX Designer", desc: "Assist product managers in designing user flows, wireframes, high-fidelity mockups, and assets." },
        { id: 6, stage: "Career Growth", title: "Head of Design / Creative Director", desc: "Oversee complete branding/design strategy, manage cross-functional design teams, and maintain product UX vision." }
      ]
    },
    {
      id: "corporate-lawyer",
      title: "Corporate Lawyer",
      stream: "Humanities",
      description: "Represent corporations in contract negotiations, commercial disputes, intellectual property filings, and regulatory mergers.",
      skills: ["Drafting Contracts", "Legal Research", "Argumentation & Oratory", "Company Law", "Arbitration"],
      certifications: ["Bar Council License", "Corporate Law PG Diploma"],
      salaryGrowth: [
        { year: "0-2 Yrs (Entry)", salary: 9 },
        { year: "3-5 Yrs (Mid)", salary: 18 },
        { year: "6-9 Yrs (Senior)", salary: 35 },
        { year: "10+ Yrs (Lead)", salary: 60 }
      ],
      roadmap: [
        { id: 1, stage: "Class 11 & 12 Subjects", title: "Oratory & History Focus", desc: "Focus on Political Science, Legal Studies, History, and English Debate club." },
        { id: 2, stage: "College / Degree", title: "Integrated B.A. LL.B (5 Years)", desc: "Gain critical exposure to criminal law, company laws, contract drafts, constitutional logic, and moot court practices." },
        { id: 3, stage: "Skills & Specialization", title: "Moot Courts & Research Papers", desc: "Participate in national mock court trials, publish research briefs, and learn draft formatting." },
        { id: 4, stage: "Internship & Portfolio", title: "Tier-1 Law Firm Internships", desc: "Secure internships under High Court judges, corporate legal teams, or Tier-1 legal offices (e.g. Cyril Amarchand)." },
        { id: 5, stage: "Job Placement", title: "Legal Associate", desc: "Draft loan agreements, review compliance filings, conduct legal research, and assist partners in trial preparations." },
        { id: 6, stage: "Career Growth", title: "Law Firm Senior Partner / Chief Legal Counsel", desc: "Advise enterprise boards, manage high-stakes commercial trials, and direct multi-billion legal disputes." }
      ]
    }
  ]
};

export const allCareersList = [
  ...careersData.science,
  ...careersData.commerce,
  ...careersData.humanities
];
