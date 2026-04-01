
export class ToolRegistry {
  constructor() {
    this.tools = new Map();
  }

  register(tool) {
    this.tools.set(tool.name, tool);
  }

  getToolDefinitions() {
    return Array.from(this.tools.values()).map(t => ({
      type: "function",
      function: {
        name: t.name,
        description: t.description,
        parameters: t.schema
      }
    }));
  }

  async execute(name, args, context) {
    const tool = this.tools.get(name);
    if (!tool) throw new Error("Tool not found");
    const safeArgs = args && typeof args === "object" ? { ...args } : {};
    if (context?.agent_id && safeArgs.agent_id == null && safeArgs.agentId == null) {
      safeArgs.agent_id = context.agent_id;
    }
    return await tool.handler(safeArgs, context);
  }
}
