import { createAgent, openai } from "@inngest/agent-kit";

const NULL_RESPONSE = {
  summary: null,
  priority: null,
  notes: null,
  resources: null,
  required_skills: null
};

export const analyseTicket = async (ticket) => {
  console.log("Analyzing ticket...", ticket);

  try {
    const supportAgent = createAgent({
      name: "AI Ticket Triage Assistant",
      model: openai({
        model: "gpt-4o-mini",
        apiKey: process.env.OPENAI_API_KEY
      }),
      system: `
You analyze technical support tickets.
Always respond with a single valid JSON object.
Never include markdown, explanations, or extra text.
If unsure, return null values.
`
    });

    const response = await supportAgent.run(`
Return ONLY valid JSON in this exact format:

{
  "summary": string | null,
  "priority": "low" | "medium" | "high" | "critical" | null,
  "notes": string | null,
  "resources": string[] | null,
  "required_skills": string[] | null
}

Ticket title: ${ticket?.title ?? ""}
Ticket description: ${ticket?.description ?? ""}
`);

    // SAFEGUARD 1: No output → NULL JSON
    if (
      !response?.output ||
      !response.output[0]?.content ||
      typeof response.output[0].content !== "string"
    ) {
      return NULL_RESPONSE;
    }

    const raw = response.output[0].content.trim();

    // SAFEGUARD 2: Must be valid JSON
    const parsed = JSON.parse(raw);

    // SAFEGUARD 3: Enforce schema strictly
    return {
      summary: parsed.summary ?? null,
      priority: ["low", "medium", "high", "critical"].includes(parsed.priority)
        ? parsed.priority
        : null,
      notes: parsed.notes ?? null,
      resources: Array.isArray(parsed.resources) ? parsed.resources : null,
      required_skills: Array.isArray(parsed.required_skills)
        ? parsed.required_skills
        : null
    };

  } catch (err) {
    // SAFEGUARD 4: Any failure → NULL JSON
    return NULL_RESPONSE;
  }
};
