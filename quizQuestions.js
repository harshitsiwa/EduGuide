export const quizQuestions = [
  {
    id: 1,
    question: "Which of these activities excites you the most in your free time?",
    type: "mcq",
    options: [
      { text: "Building/coding apps, experimenting with tech gadgets, or solving logic puzzles.", value: "science", score: { science: 3, commerce: 0, humanities: 1 } },
      { text: "Managing budget, tracking investment trends, or planning a mini-business plan.", value: "commerce", score: { science: 0, commerce: 3, humanities: 0 } },
      { text: "Sketching, writing stories/blogs, debating, or studying historical events.", value: "humanities", score: { science: 0, commerce: 0, humanities: 3 } },
      { text: "Analyzing statistics, organizing databases, or researching stock markets.", value: "mixed", score: { science: 1, commerce: 2, humanities: 0 } }
    ]
  },
  {
    id: 2,
    question: "When you read news or watch documentaries, what topics usually catch your attention?",
    type: "mcq",
    options: [
      { text: "Breakthroughs in medical science, artificial intelligence, and space exploration.", value: "science", score: { science: 3, commerce: 0, humanities: 0 } },
      { text: "Global financial systems, startup success stories, and stock market trends.", value: "commerce", score: { science: 0, commerce: 3, humanities: 1 } },
      { text: "Social justice campaigns, art exhibitions, psychology, and public policies.", value: "humanities", score: { science: 0, commerce: 0, humanities: 3 } },
      { text: "Environmental conservation, design trends, and architectural wonders.", value: "mixed", score: { science: 2, commerce: 0, humanities: 2 } }
    ]
  },
  {
    id: 3,
    question: "Rate your level of comfort with handling numbers, mathematical formulas, and raw data matrices:",
    type: "rating",
    options: [
      { text: "1 - Highly uncomfortable (Prefer verbal/creative work)", value: "low", score: { science: 0, commerce: 1, humanities: 3 } },
      { text: "2 - Moderate comfort (Can manage basic calculations)", value: "mid", score: { science: 1, commerce: 2, humanities: 2 } },
      { text: "3 - High comfort (Enjoy solving complex algebraic and data puzzles)", value: "high", score: { science: 3, commerce: 3, humanities: 0 } }
    ]
  },
  {
    id: 4,
    question: "If you were to work on a team project, which role would you naturally assume?",
    type: "mcq",
    options: [
      { text: "The technical lead/problem solver who designs the underlying mechanism.", value: "science", score: { science: 3, commerce: 1, humanities: 0 } },
      { text: "The project coordinator who manages schedules, budgets, and client relations.", value: "commerce", score: { science: 1, commerce: 3, humanities: 1 } },
      { text: "The lead designer or spokesperson who crafts the story, pitch, and aesthetic.", value: "humanities", score: { science: 0, commerce: 0, humanities: 3 } }
    ]
  },
  {
    id: 5,
    question: "Select the academic subjects that you find most engaging (Select your absolute favorite):",
    type: "interest",
    options: [
      { text: "Physics, Chemistry, Biology, Computer Science, or Mathematics.", value: "science", score: { science: 3, commerce: 0, humanities: 0 } },
      { text: "Economics, Accountancy, Business Studies, or Applied Math.", value: "commerce", score: { science: 0, commerce: 3, humanities: 1 } },
      { text: "History, Sociology, Political Science, Literature, or Psychology.", value: "humanities", score: { science: 0, commerce: 0, humanities: 3 } }
    ]
  },
  {
    id: 6,
    question: "What is your primary career motivation?",
    type: "mcq",
    options: [
      { text: "Discovering new theories, patenting technologies, or curing diseases.", value: "science", score: { science: 3, commerce: 0, humanities: 0 } },
      { text: "Creating a business empire, generating wealth, or leading global commerce.", value: "commerce", score: { science: 0, commerce: 3, humanities: 0 } },
      { text: "Empowering communities, creating beautiful art, or reforming legal policies.", value: "humanities", score: { science: 0, commerce: 0, humanities: 3 } }
    ]
  }
];
