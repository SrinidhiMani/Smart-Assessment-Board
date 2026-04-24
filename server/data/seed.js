require("dotenv").config();
const connectDB = require("../utils/db");
const Question = require("../models/Question");

const subjects = ["DSA", "DBMS", "Networks"];
const topics = {
  DSA: ["Arrays", "Trees", "Graphs", "DP", "Sorting"],
  DBMS: ["SQL", "Normalization", "Indexing", "Transactions", "Concurrency"],
  Networks: ["OSI", "Routing", "TCP", "Congestion", "Security"],
};

function buildQuestion(subject, topic, i) {
  return {
    subject,
    topic,
    difficulty: i % 3 === 0 ? "hard" : i % 2 === 0 ? "medium" : "easy",
    question: `${subject} - ${topic} concept check #${i + 1}`,
    options: [
      `${topic} option A`,
      `${topic} option B`,
      `${topic} option C`,
      `${topic} option D`,
    ],
    correctOption: i % 4,
    explanation: `In ${subject}, ${topic} concept #${i + 1} is best explained by option ${String.fromCharCode(
      65 + (i % 4)
    )}.`,
  };
}

(async () => {
  try {
    await connectDB(process.env.MONGO_URI);
    await Question.deleteMany({});

    const docs = [];
    for (const subject of subjects) {
      for (let i = 0; i < 30; i += 1) {
        const topic = topics[subject][i % topics[subject].length];
        docs.push(buildQuestion(subject, topic, i));
      }
    }

    await Question.insertMany(docs);
    console.log(`Seeded ${docs.length} questions`);
    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
})();

