
export async function POST(req) {
  const { messages } = await req.json();

  const last = messages[messages.length - 1]?.content || "";

  const reply =
    "📘 Predicted Exam Insight:\n\n" +
    "Most likely question related to: " + last +
    "\n\n- Definition type question\n- Long explanation\n- Diagram-based question";

  return Response.json({ reply });
}
