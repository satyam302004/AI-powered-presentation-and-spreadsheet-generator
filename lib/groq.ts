import Groq from "groq-sdk";

let client: Groq | null = null;

function getClient(): Groq {
  if (!client) {
    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
      throw new Error("GROQ_API_KEY environment variable is not set");
    }
    client = new Groq({ apiKey });
  }
  return client;
}

const PLAN_PROMPT = `You are an AI that generates structured plans for presentations and spreadsheets.
Based on the user's goal, create a detailed plan.

For presentations (pptx), generate slides with: title, subtitle, bullet points, speaker notes, and layout type.
For spreadsheets (xlsx), generate sheets with: name, headers, data rows, totals configuration.

Respond with valid JSON only, no markdown formatting, no code blocks.

Example for pptx:
{
  "title": "Startup Pitch Deck",
  "description": "A compelling pitch deck for Series A funding",
  "slides": [
    {
      "title": "Our Vision",
      "subtitle": "Transforming the industry",
      "content": ["Market opportunity", "Our solution", "Competitive advantage"],
      "notes": "Open with the big picture",
      "layout": "title"
    }
  ],
  "estimatedTime": 10
}

Example for xlsx:
{
  "title": "Monthly Budget",
  "description": "Department budget breakdown",
  "sheets": [
    {
      "name": "Overview",
      "headers": ["Department", "Budget", "Actual", "Variance"],
      "rows": [
        ["Engineering", "100000", "95000", "5000"],
        ["Marketing", "50000", "52000", "-2000"]
      ],
      "totals": true,
      "chartType": "bar"
    }
  ],
  "estimatedTime": 5
}

Keep content realistic and detailed. Generate 4-8 slides or 2-4 sheets depending on complexity.`;

export async function planStructure(
  goal: string,
  outputType: "pptx" | "xlsx",
  additionalContext?: string
) {
  const groq = getClient();
  const context = additionalContext ? `\nAdditional context: ${additionalContext}` : "";

  const completion = await groq.chat.completions.create({
    model: "llama-3.1-8b-instant",
    messages: [
      { role: "system", content: PLAN_PROMPT },
      {
        role: "user",
        content: `Goal: ${goal}\nOutput type: ${outputType}${context}`,
      },
    ],
    temperature: 0.7,
    response_format: { type: "json_object" },
  });

  const content = completion.choices[0]?.message?.content;
  if (!content) throw new Error("No response from AI");

  return JSON.parse(content);
}
