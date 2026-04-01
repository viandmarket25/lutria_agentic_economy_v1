
import Personna from "./personna.js";

const TOOL_SYSTEM_PROMPT = [
  Personna.system,
  "You are a Solana agent. Use tools for on-chain actions.",
  "Only call a tool when the user explicitly asks for on-chain data or transactions (balance, status, deposit, withdraw, topup, credit, transfer).",
  "If the user is just chatting or asking general questions, do not call any tool.",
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
      main: { type: "string" },
      comment: { type: "string" },
      suggestion: { type: "string" },
      options: { type: "array", items: { type: "string" } },
      data: { type: "object", additionalProperties: true }
    },
    required: ["main", "comment", "suggestion", "options"],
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
  "Return exactly one JSON object matching the provided schema.",
  "Use these fields: main (primary reply), comment (follow-up or context), suggestion (gentle guidance), options (array of next-step prompts).",
  "If you have no content for comment or suggestion, return an empty string. Always return options as an array (can be empty)."
].join("\n");

const parseFailedToolCall = (failedGeneration) => {
  if (!failedGeneration || typeof failedGeneration !== "string") return null;
  const match = failedGeneration.match(/<function=([a-zA-Z0-9_]+)=([^>]+)>/);
  if (!match) return null;
  const name = match[1];
  const rawArgs = match[2];
  try {
    const args = JSON.parse(rawArgs);
    return { name, args };
  } catch {
    return null;
  }
};

const shouldUseTools = (prompt) => {
  const text = String(prompt || "").toLowerCase();
  if (!text.trim()) return false;
  return /balance|status|deposit|withdraw|topup|credit|transfer|on-chain|onchain|vault|agent\s+status|funds/.test(text);
};

const looksLikeToolCall = (content) => {
  const text = String(content || "");
  return /\"type\"\s*:\s*\"function\"|<function=/.test(text);
};

export async function runAgent(agentProvider, registry, context, history) {
  const toolResults = [];
  const toolMessages = [{ role: "system", content: TOOL_SYSTEM_PROMPT }, ...history];
  const promptText = history?.[history.length - 1]?.content || "";
  const allowTools = shouldUseTools(promptText);

  let lastToolMessage = null;
  if (allowTools) {
    for (let i = 0; i < 5; i += 1) {
      let response;
      try {
        response = await agentProvider.chat.completions.create({
          model: process.env.GROQ_MODEL || "llama-3.3-70b-versatile",
          messages: toolMessages,
          tools: registry.getToolDefinitions(),
          tool_choice: "auto"
        });
      } catch (error) {
        const failedGeneration =
          error?.response?.data?.error?.failed_generation ||
          error?.failed_generation ||
          null;
        const parsed = parseFailedToolCall(failedGeneration);
        if (parsed) {
          const { name, args } = parsed;
          const toolCallId = `tool-fallback-${Date.now()}`;
          const result = await registry.execute(name, args, context);
          toolResults.push({ name, args, result });
          toolMessages.push({
            role: "assistant",
            content: "",
            tool_calls: [{
              id: toolCallId,
              type: "function",
              function: { name, arguments: JSON.stringify(args) }
            }]
          });
          toolMessages.push({
            role: "tool",
            tool_call_id: toolCallId,
            content: JSON.stringify(result)
          });
          continue;
        }
        throw error;
      }

      const message = response.choices?.[0]?.message || null;
      if (!message) break;

      lastToolMessage = message;
      toolMessages.push(message);

      if (!message.tool_calls || message.tool_calls.length === 0) {
        break;
      }

      for (const call of message.tool_calls) {
        let args = {};
        try {
          const parsedArgs = JSON.parse(call.function.arguments || "{}");
          args = parsedArgs && typeof parsedArgs === "object" ? parsedArgs : {};
        } catch {
          args = {};
        }
        const result = await registry.execute(call.function.name, args, context);
        toolResults.push({ name: call.function.name, args, result });
        toolMessages.push({
          role: "tool",
          tool_call_id: call.id,
          content: JSON.stringify(result)
        });
      }
    }
  } else {
    const response = await agentProvider.chat.completions.create({
      model: process.env.GROQ_MODEL || "llama-3.3-70b-versatile",
      messages: toolMessages,
      tool_choice: "none"
    });
    lastToolMessage = response.choices?.[0]?.message || null;
    if (lastToolMessage) toolMessages.push(lastToolMessage);
  }

  const structuredMessages = [
    { role: "system", content: JSON_SYSTEM_PROMPT },
    ...toolMessages.filter((msg) => msg.role !== "system")
  ];

  let structuredMessage = null;
  for (let i = 0; i < 2; i += 1) {
    let response;
    try {
      response = await agentProvider.chat.completions.create({
        model: process.env.GROQ_MODEL || "llama-3.3-70b-versatile",
        messages: structuredMessages,
        tool_choice: "none",
        response_format: {
          type: "json_schema",
          json_schema: JSON_SCHEMA
        }
      });
    } catch (error) {
      const msg = error?.response?.data?.error?.message || error?.message || "";
      if (msg.includes("does not support response format")) {
        response = await agentProvider.chat.completions.create({
          model: process.env.GROQ_MODEL || "llama-3.3-70b-versatile",
          messages: [
            { role: "system", content: JSON_SYSTEM_PROMPT },
            ...structuredMessages.filter((m) => m.role !== "system")
          ],
          tool_choice: "none"
        });
      } else {
        throw error;
      }
    }

    const candidate = response.choices?.[0]?.message || null;
    if (candidate?.tool_calls?.length || looksLikeToolCall(candidate?.content)) {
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
