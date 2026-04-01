export * from "./agentic_topup.js";
export * from "./agentic_credit.js";
export * from "./get_agent_status.js";
export * from "./get_agent_balance.js";

/*



*/

export function setupTools(registry) {
  import("./agentic_topup.js").then(({ agentic_topup }) => registry.register(agentic_topup));
  import("./agentic_credit.js").then(({ agentic_credit }) => registry.register(agentic_credit));
  import("./get_agent_status.js").then(({ get_agent_status }) => registry.register(get_agent_status));
  import("./get_agent_balance.js").then(({ get_agent_balance }) => registry.register(get_agent_balance));
}
