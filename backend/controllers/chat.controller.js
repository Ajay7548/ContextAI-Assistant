import { findRelevantDocsVector } from "../services/vector.service.js";
import { getAIResponse } from "../services/ai.service.js";

export const chatController = async (req, res, next) => {
  try {
    const { question, namespace } = req.body;

    // 1. Get context (RAG)
    const context = await findRelevantDocsVector(question, { namespace });

    // 2. AI response
    const answer = await getAIResponse(context, question);

    return res.status(200).json({ answer, contextFound: Boolean(context) });

  } catch (error) {
    next(error);
  }
};
