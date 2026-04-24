const OpenAI = require("openai");
const { getSubjectSummary, translateText } = require("../utils/translator");

const client = process.env.OPENAI_API_KEY
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null;

async function withOpenAI(prompt, fallback) {
  if (!client) return fallback;
  try {
    const response = await client.responses.create({
      model: "gpt-4.1-mini",
      input: prompt,
    });
    return response.output_text || fallback;
  } catch (error) {
    return fallback;
  }
}

async function getSummary(req, res, next) {
  try {
    const { subject, language } = req.body;
    const baseSummary = getSubjectSummary(subject, "en");
    const fallback = language === "en" ? baseSummary : await translateText(baseSummary, language);

    const summary = await withOpenAI(
      `Create a concise 6 line revision summary for ${subject}. Language: ${language || "en"}`,
      fallback
    );

    res.json({ summary });
  } catch (error) {
    next(error);
  }
}

async function chatbot(req, res, next) {
  try {
    const { message, context } = req.body;
    const fallback = "Focus on concepts, solve 2 medium and 1 hard question per topic, and revise mistakes daily.";
    const answer = await withOpenAI(
      `You are a student mentor chatbot. Context: ${context || "none"}. User: ${message}`,
      fallback
    );
    res.json({ answer });
  } catch (error) {
    next(error);
  }
}

async function personalizedFeedback(req, res, next) {
  try {
    const { weakAreas, score, total } = req.body;
    const fallback = `Score: ${score}/${total}. Improve these areas: ${(weakAreas || []).join(", ") || "time management"}.`;
    const feedback = await withOpenAI(
      `Generate personalized study feedback for score ${score}/${total} and weak areas ${(weakAreas || []).join(", ")}`,
      fallback
    );
    res.json({ feedback });
  } catch (error) {
    next(error);
  }
}

async function generateQuestions(req, res, next) {
  try {
    const { subject, syllabus } = req.body;
    const fallback = [
      {
        question: `What is a core concept in ${subject}?`,
        options: ["Abstraction", "Painting", "Grammar", "Poetry"],
        correctOption: 0,
        explanation: "Abstraction is a core technical concept.",
      },
    ];

    const output = await withOpenAI(
      `Create 5 MCQ JSON objects for ${subject}. Syllabus: ${syllabus}. Return strict JSON array with question, options(4), correctOption, explanation.`,
      JSON.stringify(fallback)
    );

    let questions = fallback;
    try {
      questions = JSON.parse(output);
    } catch (error) {
      questions = fallback;
    }

    res.json({ questions });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getSummary,
  chatbot,
  personalizedFeedback,
  generateQuestions,
};

