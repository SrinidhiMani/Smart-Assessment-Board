function getDifficultyFromAccuracy(accuracy) {
  if (accuracy >= 0.8) return "hard";
  if (accuracy >= 0.45) return "medium";
  return "easy";
}

function summarizeWeakAreas(questions, answers) {
  const topics = {};
  questions.forEach((q) => {
    const ans = answers.find((a) => String(a.questionId) === String(q._id));
    const isCorrect = ans && ans.selected === q.correctOption;
    if (!isCorrect) {
      topics[q.topic] = (topics[q.topic] || 0) + 1;
    }
  });
  return Object.entries(topics)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([topic]) => topic);
}

module.exports = {
  getDifficultyFromAccuracy,
  summarizeWeakAreas,
};

