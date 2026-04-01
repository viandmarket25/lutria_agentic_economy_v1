import path from "path";
import { createRequire } from "module";
import baseUrl from "../base-url.js";
import signals from "./libs/handler.js";

const backendRoot = path.resolve(baseUrl);
const agenticRoot = path.resolve(baseUrl, "agentic");
if (!process.env.AGENTIC_BASE_DIR) {
  process.env.AGENTIC_BASE_DIR = backendRoot;
}

let managerPromise = null;
let chatUtilsPromise = null;

const getChatUtils = async () => {
  if (!chatUtilsPromise) {
    chatUtilsPromise = import("../agentic/src/chat-utils.js");
  }
  return chatUtilsPromise;
};

const getManager = async () => {
  if (!managerPromise) {
    const { AgenticManager } = await import("../agentic/src/agentic-manager.js");
    managerPromise = new AgenticManager().initialize();
  }
  return managerPromise;
};

const createGroqProvider = async () => {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey || apiKey === "your_groq_api_key") return null;

  const require = createRequire(path.join(backendRoot, "package.json"));
  const { Groq } = require("groq-sdk");
  const groq = new Groq({ apiKey });

  const model = process.env.GROQ_MODEL || "llama-3.3-70b-versatile";
  return {
    chat: {
      completions: {
        create: async (options) => {
          return await groq.chat.completions.create({
            ...options,
            model: options.model || model
          });
        }
      }
    }
  };
};

const buildResponsePayload = (message, payload) => {
  return JSON.stringify({
    signalType: message.signalType,
    data: payload
  });
};

signals.use("agentic/ask", async (message) => {
  const request =
    message?.data?.data?.data ||
    message?.data?.data ||
    message?.data ||
    {};
  const prompt =
    typeof request.prompt === "string"
      ? request.prompt
      : typeof request.text === "string"
        ? request.text
        : "";
  const agentId = Number(request.agentId ?? request.agent_id);
  const requestId = request.requestId ?? request.request_id ?? null;

  // Ignore pure subscribe/heartbeat messages that don't carry a request.
  if (!prompt && !requestId && !Number.isFinite(agentId)) {
    return;
  }

  if (!prompt) {
    const payload = buildResponsePayload(message, {
      ok: false,
      requestId,
      error: "Missing prompt"
    });
    await signals.broadcast(message.topic, payload);
    return;
  }

  if (!Number.isFinite(agentId) || agentId <= 0) {
    const payload = buildResponsePayload(message, {
      ok: false,
      requestId,
      error: "Missing or invalid agentId"
    });
    await signals.broadcast(message.topic, payload);
    return;
  }

  const manager = await getManager();
  const agentProvider = await createGroqProvider();

  if (!agentProvider) {
    const payload = buildResponsePayload(message, {
      ok: false,
      requestId,
      error: "AI provider not configured (missing GROQ_API_KEY)"
    });
    await signals.broadcast(message.topic, payload);
    return;
  }

  try {
    const { message: agentMessage, toolResults } = await manager.runInteractiveAgent(
      agentId,
      prompt,
      agentProvider
    );

    let responsePayload = null;
    if (agentMessage?.content) {
      if (typeof agentMessage.content === "object") {
        responsePayload = agentMessage.content;
      } else if (typeof agentMessage.content === "string") {
        const { safeJsonParse } = await getChatUtils();
        const parsed = safeJsonParse(agentMessage.content.trim());
        if (parsed.error) {
          responsePayload = agentMessage.content;
        } else {
          responsePayload = parsed.value;
        }
      }
    }

    const payload = buildResponsePayload(message, {
      ok: true,
      requestId,
      response: responsePayload,
      toolResults: toolResults || []
    });
    const safeStringify = (value) =>
      JSON.stringify(value, (key, val) => (typeof val === "bigint" ? val.toString() : val), 2);
    console.log("agentic/ask response payload:", safeStringify(payload));
    await signals.broadcast(message.topic, payload);
  } catch (error) {
    const payload = buildResponsePayload(message, {
      ok: false,
      requestId,
      error: error?.message || "Agentic runtime error"
    });
    const safeStringify = (value) =>
      JSON.stringify(value, (key, val) => (typeof val === "bigint" ? val.toString() : val), 2);
    console.log("agentic/ask error payload:", safeStringify(payload));
    await signals.broadcast(message.topic, payload);
  }
});
