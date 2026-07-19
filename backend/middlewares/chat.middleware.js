export function validateChatRequest(req, res, next) {
  const { question } = req.body;

  if (!question || typeof question !== "string" || !question.trim()) {
    return res.status(400).json({ message: "Question required" });
  }

  return next();
}
