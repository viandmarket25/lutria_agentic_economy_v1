import chalk from "chalk";

function safeJsonParse(text) {
  try {
    return { value: JSON.parse(text), error: null };
  } catch (err) {
    return { value: null, error: err };
  }
}

function formatValue(value) {
  if (value === null || value === undefined) return "";
  if (typeof value === "number") return value.toString();
  if (typeof value === "boolean") return value ? "true" : "false";
  if (typeof value === "string") return value;
  return JSON.stringify(value);
}

function toSentenceCase(text) {
  if (!text) return "";
  const trimmed = text.trim();
  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
}

function describeToolResult(tool) {
  const lines = [];
  const name = tool?.name;
  const args = tool?.args || {};
  const result = tool?.result || {};

  if (name === "getBalance" && typeof result.sol === "number") {
    lines.push(`Your wallet balance is ${result.sol} SOL.`);
  }

  if (name === "transferSOL") {
    if (typeof args.amount === "number" && args.to) {
      lines.push(`Sent ${args.amount} SOL to ${args.to}.`);
    }
    if (result.signature) {
      lines.push(`Transaction signature: ${result.signature}.`);
    }
  }

  if (name === "swap") {
    const inAmount = args?.quoteResponse?.inAmount || result?.quoteResponse?.inAmount;
    const outAmount = args?.quoteResponse?.outAmount || result?.quoteResponse?.outAmount;
    const inputMint = args?.quoteResponse?.inputMint || result?.quoteResponse?.inputMint;
    const outputMint = args?.quoteResponse?.outputMint || result?.quoteResponse?.outputMint;
    if (inAmount && outAmount && inputMint && outputMint) {
      lines.push(`Swap prepared from ${inAmount} of ${inputMint} to ${outAmount} of ${outputMint}.`);
    } else {
      lines.push("Swap executed.");
    }
    if (result.signature) {
      lines.push(`Swap signature: ${result.signature}.`);
    }
  }

  if (name === "getQuote") {
    const inAmount = result?.inAmount || result?.routePlan?.[0]?.swapInfo?.inAmount;
    const outAmount = result?.outAmount || result?.routePlan?.[0]?.swapInfo?.outAmount;
    const inputMint = result?.inputMint;
    const outputMint = result?.outputMint;
    if (inAmount && outAmount && inputMint && outputMint) {
      lines.push(`Quote: ${inAmount} of ${inputMint} → ${outAmount} of ${outputMint}.`);
    } else {
      lines.push("Quote fetched.");
    }
  }

  if (name === "getSwapInstructions") {
    lines.push("Swap instructions prepared.");
  }

  return lines;
}

function describeData(data) {
  if (!data || typeof data !== "object") return [];

  const lines = [];
  if (typeof data.greeting === "string") {
    lines.push(data.greeting.replace(/\s+/g, " ").trim());
  }
  if (typeof data.question === "string") {
    lines.push(data.question.replace(/\s+/g, " ").trim());
  }
  if (typeof data.sol_balance === "number") {
    lines.push(`Your wallet balance is ${data.sol_balance} SOL.`);
  }
  if (data.balance && typeof data.balance === "object") {
    const sol = data.balance.SOL ?? data.balance.sol;
    if (typeof sol === "number") {
      lines.push(`Your wallet balance is ${sol} SOL.`);
    }
  }
  if (typeof data.current_price === "number") {
    lines.push(`Current price is ${data.current_price}.`);
  }
  if (typeof data.price === "number") {
    lines.push(`Current price is ${data.price}.`);
  }
  if (data.signature) {
    lines.push(`Transaction signature: ${data.signature}.`);
  }

  const knownKeys = new Set([
    "greeting",
    "question",
    "sol_balance",
    "balance",
    "current_price",
    "price",
    "signature"
  ]);
  const extra = Object.entries(data).filter(([key]) => !knownKeys.has(key));
  if (extra.length && lines.length === 0) {
    const pairs = extra.map(([key, value]) => `${key}=${formatValue(value)}`);
    lines.push(`Details: ${pairs.join(", ")}.`);
  }

  return lines;
}

function renderHumanPayload(payload, toolResults) {
  const lines = [];

  if (Array.isArray(toolResults)) {
    for (const tool of toolResults) {
      lines.push(...describeToolResult(tool));
    }
  }

  if (payload?.data) {
    lines.push(...describeData(payload.data));
  }

  if (payload?.warnings?.length) {
    for (const warning of payload.warnings) {
      lines.push(`Warning: ${warning}`);
    }
  }

  if (lines.length === 0 && payload?.comments?.length) {
    for (const comment of payload.comments) {
      lines.push(toSentenceCase(comment));
    }
  }

  for (const line of lines) {
    console.log(chalk.white(line));
  }

  if (payload?.suggestions?.length) {
    for (const suggestion of payload.suggestions) {
      if (String(suggestion).trim() === "await_user_input") continue;
      console.log(chalk.dim(`- ${suggestion}`));
    }
  }

  if (payload?.next_actions?.length) {
    for (const action of payload.next_actions) {
      if (String(action).trim() === "await_user_input") continue;
      console.log(chalk.dim(`- ${action}`));
    }
  }
}

export {
  safeJsonParse,
  formatValue,
  toSentenceCase,
  describeToolResult,
  describeData,
  renderHumanPayload
};