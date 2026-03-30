import babelParser from '@babel/parser';
import traverse from '@babel/traverse';

// Disallowed patterns
const disallowedPatterns = ['require', 'process', 'fs', 'child_process', 'eval'];

function validateCode(strategyCode) {
  try {
    // Use Babel parser to generate a compatible AST
    const ast = babelParser.parse(strategyCode, {
      sourceType: 'module', // Use 'module' for modern JavaScript
      plugins: ['jsx', 'typescript'], // Add plugins if needed
    });

    let isValid = true;
    let reason = '';

    // Traverse the AST to validate code
    traverse(ast, {
      Identifier(path) {
        if (disallowedPatterns.includes(path.node.name)) {
          isValid = false;
          reason = `Usage of "${path.node.name}" is not allowed.`;
          path.stop(); // Stop traversal when a violation is found
        }
      },
      WhileStatement(path) {
        isValid = false;
        reason = 'Infinite loops (e.g., while(true)) are not allowed.';
        path.stop();
      },
      ForStatement(path) {
        const loopCondition = path.node.test && path.node.test.type;
        if (loopCondition === 'Literal' && path.node.test.value === true) {
          isValid = false;
          reason = 'Infinite loops in "for" statements are not allowed.';
          path.stop();
        }
      },
    });

    if (isValid) return { isValid: true };
    return { isValid: false, reason };
  } catch (err) {
    return { isValid: false, reason: 'Code parsing error: ' + err.message };
  }
}

export { validateCode };