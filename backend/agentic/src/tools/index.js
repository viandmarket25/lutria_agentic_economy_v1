export * from "./get_balance.js";
export * from "./transfer_sol.js";
export * from "./get_token_balances.js";
export * from "./buy.js";
export * from "./buy_close.js";
export * from "./get_current_price.js";
export * from "./get_agent_status.js";

/*



*/

export function setupTools(registry) {
  import("./get_balance.js").then(({ get_balance }) => registry.register(get_balance));
  import("./transfer_sol.js").then(({ transfer_sol }) => registry.register(transfer_sol));
  import("./get_token_balances.js").then(({ get_token_balances }) => registry.register(get_token_balances));
  import("./buy.js").then(({ buy }) => registry.register(buy));
  import("./buy_close.js").then(({ buy_close }) => registry.register(buy_close));
  import("./get_current_price.js").then(({ get_current_price }) => registry.register(get_current_price));
  import("./get_agent_status.js").then(({ get_agent_status }) => registry.register(get_agent_status));
}

