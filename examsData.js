export const examsData = [
  {
    id: "jee-advanced",
    name: "JEE Advanced (Joint Entrance Examination)",
    stream: "Science",
    category: "Engineering",
    date: "2026-06-08", // Set slightly in the future relative to current time May 2026
    difficulty: "Extreme",
    eligibility: "Top 2,50,000 qualifiers of JEE Main, 10+2 with Physics, Chemistry, and Mathematics (min 75%).",
    prepStrategy: "Master conceptual clarity in application-based questions. Dedicate 60% time to solving multi-concept advanced papers, focusing on negative marking strategies and time-boxed mock sessions.",
    syllabus: [
      { unit: "Physics", topics: "Rotational Mechanics, Electrodynamics, Modern Physics, Thermodynamics, Optics" },
      { unit: "Chemistry", topics: "Organic Synthesis, Coordination Chemistry, Chemical Equilibrium, Electrochemistry" },
      { unit: "Mathematics", topics: "Integral Calculus, Coordinate Geometry, Complex Numbers, Probability, Matrices" }
    ],
    trackerItems: [
      { id: "jee-t1", text: "Revise Rotation and Electrodynamics notes", completed: false },
      { id: "jee-t2", text: "Complete Chemistry past 10 years papers", completed: false },
      { id: "jee-t3", text: "Solve 5 Math mock papers under 3-hour timer", completed: false },
      { id: "jee-t4", text: "Complete high-weightage error tracking sheet", completed: false }
    ]
  },
  {
    id: "neet-ug",
    name: "NEET UG (National Eligibility cum Entrance Test)",
    stream: "Science",
    category: "Medical",
    date: "2026-06-28",
    difficulty: "Hard",
    eligibility: "10+2 with Physics, Chemistry, Biology/Biotechnology, and English (min 50% for General). Min age 17.",
    prepStrategy: "Biology NCERT should be memorized word-for-word. Practice high-speed Physics numerical calculations and conceptual chemistry equations regularly. Focus on speed and accuracy.",
    syllabus: [
      { unit: "Biology", topics: "Human Physiology, Genetics & Evolution, Plant Anatomy, Ecology, Cell Biology" },
      { unit: "Chemistry", topics: "Chemical Bonding, Hydrocarbons, P-Block Elements, Mole Concept, Polymers" },
      { unit: "Physics", topics: "Kinematics, Thermodynamics, Optics, Semiconductors, Waves & Sound" }
    ],
    trackerItems: [
      { id: "neet-t1", text: "Thoroughly review NCERT Genetics twice", completed: false },
      { id: "neet-t2", text: "Solve 200 Biology MCQs daily", completed: false },
      { id: "neet-t3", text: "Memorize chemical formula cheat sheet", completed: false },
      { id: "neet-t4", text: "Complete speed run mock for Physics section", completed: false }
    ]
  },
  {
    id: "clat",
    name: "CLAT (Common Law Admission Test)",
    stream: "Humanities",
    category: "Law",
    date: "2026-07-14",
    difficulty: "Moderate",
    eligibility: "10+2 or equivalent with minimum 45% marks (40% for SC/ST). No upper age limit.",
    prepStrategy: "Develop highly efficient reading speeds. Read editorial pieces daily, practice logical deductive arguments, and build a strong grasp of current affairs and basic legal structures.",
    syllabus: [
      { unit: "English & Logic", topics: "Comprehension Passages, Critical Reasoning, Syllogisms, Analogies" },
      { unit: "Current & GK", topics: "National Developments, International Treaties, Awards, Sports, Historic Judgments" },
      { unit: "Legal Reasoning", topics: "Law of Torts, Law of Contracts, Criminal Liability, Constitutional Rules" }
    ],
    trackerItems: [
      { id: "clat-t1", text: "Read 3 newspaper editorials and summarize arguments", completed: false },
      { id: "clat-t2", text: "Revise contract law basics and sample scenarios", completed: false },
      { id: "clat-t3", text: "Attempt 2 sectional mock reading tests", completed: false }
    ]
  },
  {
    id: "cat",
    name: "CAT (Common Admission Test)",
    stream: "Commerce",
    category: "Management",
    date: "2026-08-15",
    difficulty: "Hard",
    eligibility: "Bachelor's Degree with minimum 50% marks or equivalent CGPA (45% for SC/ST/PwD). Final year students eligible.",
    prepStrategy: "Prioritize Logical Reasoning and Data Interpretation (LRDI). Strengthen arithmetic and algebra base for Quant, and practice diverse reading comprehensions for VARC.",
    syllabus: [
      { unit: "VARC", topics: "Reading Comprehension, Para-jumbles, Verbal Logic, Summary Completion" },
      { unit: "DILR", topics: "Matrix Arrangements, Logical Games, Graphs & Tables, Caselets, Venn Diagrams" },
      { unit: "Quantitative Ability", topics: "Arithmetic, Algebra, Number Systems, Modern Mathematics, Geometry" }
    ],
    trackerItems: [
      { id: "cat-t1", text: "Solve 4 complex DILR arrangement sets", completed: false },
      { id: "cat-t2", text: "Read 2 essays on Aeon/Guardian for reading test", completed: false },
      { id: "cat-t3", text: "Complete quantitative speed drill on algebra", completed: false }
    ]
  }
];
