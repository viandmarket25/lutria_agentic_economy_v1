
import Personna from "./personna.js";

const TOOL_SYSTEM_PROMPT = [
  Personna.system,
  "You are a Solana agent. Use tools for on-chain actions.",
  "You already have the user's wallet address in context; do not ask for it.",
  "Do not mention tools or internal steps in user-facing output.",
  "Do not describe your internal reasoning or actions (e.g., 'User greeted', 'Asked for clarification').",
  "Be concise. If a request cannot be done, say so briefly and offer the closest supported action.",
  "Trading is supported through our protocol using Address Lookup Tables (ALTs).",
  "Only protocol-specific trading is supported. External DEX trading is not supported.",
  "Ask for clarification only when required to proceed."
].join("\n");

const JSON_SCHEMA = {
  name: "agent_response",
  strict: false,
  schema: {
    type: "object",
    properties: {
      comments: { type: "array", items: { type: "string" } },
      suggestions: { type: "array", items: { type: "string" } },
      data: { type: "object", additionalProperties: true },
      warnings: { type: "array", items: { type: "string" } },
      next_actions: { type: "array", items: { type: "string" } }
    },
    required: ["comments", "suggestions", "data", "warnings", "next_actions"],
    additionalProperties: false
  }
};

const JSON_SYSTEM_PROMPT = [
  Personna.system,
  "You are a Solana agent. Use the context and tool results to respond.",
  "You already have the user's wallet address in context; do not ask for it.",
  "Do not mention tools or internal steps in user-facing output.",
  "Do not describe your internal reasoning or actions. Respond directly to the user.",
  "Do not suggest other DEXes or external services. Offer only supported actions.",
  "Trading is supported through our protocol using Address Lookup Tables (ALTs).",
  "Only protocol-specific trading is supported. External DEX trading is not supported.",
  "You must respond with STRICT JSON only. No prose, no markdown, no code fences.",
  "Return the JSON in the assistant message content (not as a tool call).",
  "Return exactly one JSON object matching the provided schema."
].join("\n");

export async function runAgent(agentProvider, registry, context, history) {
  const toolResults = [];
  const toolMessages = [{ role: "system", content: TOOL_SYSTEM_PROMPT }, ...history];

  let lastToolMessage = null;
  for (let i = 0; i < 5; i += 1) {
    const response = await agentProvider.chat.completions.create({
      model: process.env.GROQ_MODEL || "llama-3.3-70b-versatile",
      messages: toolMessages,
      tools: registry.getToolDefinitions(),
      tool_choice: "auto"
    });

    const message = response.choices?.[0]?.message || null;
    if (!message) break;

    lastToolMessage = message;
    toolMessages.push(message);

    if (!message.tool_calls || message.tool_calls.length === 0) {
      break;
    }

    for (const call of message.tool_calls) {
      const args = JSON.parse(call.function.arguments || "{}");
      const result = await registry.execute(call.function.name, args, context);
      toolResults.push({ name: call.function.name, args, result });
      toolMessages.push({
        role: "tool",
        tool_call_id: call.id,
        content: JSON.stringify(result)
      });
    }
  }

  const structuredMessages = [
    { role: "system", content: JSON_SYSTEM_PROMPT },
    ...toolMessages.filter((msg) => msg.role !== "system")
  ];

  let structuredMessage = null;
  for (let i = 0; i < 2; i += 1) {
    const response = await agentProvider.chat.completions.create({
      model: process.env.GROQ_MODEL || "llama-3.3-70b-versatile",
      messages: structuredMessages,
      tool_choice: "none",
      response_format: {
        type: "json_schema",
        json_schema: JSON_SCHEMA
      }
    });

    const candidate = response.choices?.[0]?.message || null;
    if (candidate?.tool_calls?.length) {
      structuredMessages.unshift({
        role: "system",
        content: "TOOLS ARE DISABLED. Do not call any tool. Return only JSON."
      });
      continue;
    }
    structuredMessage = candidate;
    break;
  }

  return { message: structuredMessage || lastToolMessage, toolResults };
}
