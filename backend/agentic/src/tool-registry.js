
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
    return await tool.handler(args, context);
  }
}
