import path from "path";

const getAgenticBaseDir = () => {
  return process.env.AGENTIC_BASE_DIR || process.cwd();
};

const resolveAgenticPath = (...segments) => {
  return path.resolve(getAgenticBaseDir(), ...segments);
};

export { getAgenticBaseDir, resolveAgenticPath };
