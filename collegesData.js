export const collegesData = [
  {
    id: "iit-bombay",
    name: "IIT Bombay (Indian Institute of Technology)",
    rank: 1,
    state: "Maharashtra",
    feeStructure: "2.2 Lakhs / Year",
    placements: "21.82 LPA Average",
    highestPackage: "1.16 Crore",
    branches: ["Computer Science", "Electrical Engineering", "Mechanical Engineering"],
    cutoffs: {
      "Computer Science": {
        "General": [67, 59, 66, 62, 57], // years 2021 to 2025
        "OBC": [32, 28, 30, 25, 22],
        "SC/ST": [14, 12, 11, 10, 8]
      },
      "Electrical Engineering": {
        "General": [420, 390, 405, 381, 360],
        "OBC": [190, 175, 180, 166, 155],
        "SC/ST": [95, 88, 90, 82, 75]
      },
      "Mechanical Engineering": {
        "General": [1200, 1150, 1180, 1090, 1050],
        "OBC": [550, 520, 530, 490, 465],
        "SC/ST": [280, 260, 270, 245, 230]
      }
    }
  },
  {
    id: "iit-delhi",
    name: "IIT Delhi (Indian Institute of Technology)",
    rank: 2,
    state: "Delhi",
    feeStructure: "2.25 Lakhs / Year",
    placements: "20.5 LPA Average",
    highestPackage: "1.05 Crore",
    branches: ["Computer Science", "Electrical Engineering", "Mechanical Engineering"],
    cutoffs: {
      "Computer Science": {
        "General": [115, 102, 118, 105, 98],
        "OBC": [54, 48, 50, 45, 41],
        "SC/ST": [22, 19, 21, 18, 16]
      },
      "Electrical Engineering": {
        "General": [553, 512, 530, 498, 480],
        "OBC": [245, 230, 235, 220, 210],
        "SC/ST": [110, 102, 105, 96, 90]
      },
      "Mechanical Engineering": {
        "General": [1450, 1390, 1420, 1350, 1290],
        "OBC": [620, 590, 600, 570, 545],
        "SC/ST": [310, 290, 300, 280, 265]
      }
    }
  },
  {
    id: "bits-pilani",
    name: "BITS Pilani (Birla Institute of Technology and Science)",
    rank: 15,
    state: "Rajasthan",
    feeStructure: "4.8 Lakhs / Year",
    placements: "17.4 LPA Average",
    highestPackage: "74 Lakhs",
    branches: ["Computer Science", "Electrical Engineering", "Mechanical Engineering"],
    cutoffs: {
      "Computer Science": {
        "General": [320, 312, 331, 318, 305], // Score base instead of ranks
        "OBC": [300, 295, 310, 298, 288],
        "SC/ST": [250, 240, 255, 246, 235]
      },
      "Electrical Engineering": {
        "General": [280, 272, 285, 275, 268],
        "OBC": [260, 255, 266, 258, 250],
        "SC/ST": [210, 202, 215, 208, 198]
      },
      "Mechanical Engineering": {
        "General": [235, 228, 244, 232, 220],
        "OBC": [215, 208, 220, 210, 202],
        "SC/ST": [170, 162, 175, 166, 158]
      }
    }
  },
  {
    id: "dtu-delhi",
    name: "DTU Delhi (Delhi Technological University)",
    rank: 29,
    state: "Delhi",
    feeStructure: "1.9 Lakhs / Year",
    placements: "15.1 LPA Average",
    highestPackage: "64 Lakhs",
    branches: ["Computer Science", "Electrical Engineering", "Mechanical Engineering"],
    cutoffs: {
      "Computer Science": {
        "General": [4200, 3950, 4100, 3850, 3600],
        "OBC": [9800, 9300, 9500, 8900, 8400],
        "SC/ST": [22000, 20500, 21000, 19500, 18500]
      },
      "Electrical Engineering": {
        "General": [11200, 10500, 10800, 10200, 9700],
        "OBC": [22000, 20800, 21200, 19800, 18900],
        "SC/ST": [48000, 45000, 46000, 43000, 41000]
      },
      "Mechanical Engineering": {
        "General": [15400, 14600, 15000, 14200, 13500],
        "OBC": [31000, 29000, 30000, 28000, 26500],
        "SC/ST": [62000, 58000, 60000, 56000, 53000]
      }
    }
  }
];
