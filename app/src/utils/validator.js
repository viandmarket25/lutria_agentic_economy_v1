function validateCode(strategyCode) {
  const config = {
    //  requiredFunctions: 'initialize|onDataUpdate|calculatePosition|riskManagement|exitStrategy',
    requiredFunctions: 'runCondition',
    disallowedPatterns: 'require|import|process|fs|child_process|eval|Function|setTimeout|setInterval|XMLHttpRequest|fetch|WebSocket|__proto__|constructor|prototype',
    dangerousGlobals: 'window\\.|document\\.|globalThis\\.|self\\.|this\\.',
    maxLineCount: 500,
    maxFunctionComplexity: 50,
  };

  let isValid = true;
  const errors = [];
  const warnings = [];
  const functionAnalysis = {};

  // Guard clause: Handle undefined or empty code input
  if (!strategyCode || typeof strategyCode !== 'string') {
    return {
      isValid: false,
      errors: [{ type: 'INPUT_ERROR', message: 'Code input is invalid or empty.' }],
      warnings,
      functionAnalysis
    };
  }

  // Normalize code: remove excess whitespace and unify line endings
  strategyCode = strategyCode.replace(/\r\n/g, '\n').trim();

  // **Step 1: Check for disallowed patterns**
  checkDisallowedPatterns(strategyCode, config.disallowedPatterns, errors);

  // **Step 2: Check for infinite loops**
  checkInfiniteLoops(strategyCode, errors);

  // **Step 3: Check for missing semicolons**
  checkMissingSemicolons(strategyCode, errors);

  // **Step 4: Check for required functions**
  checkRequiredFunctions(strategyCode, config.requiredFunctions, errors);

  // **Step 5: Analyze function complexity**
  analyzeFunctions(strategyCode, functionAnalysis, warnings, config.maxFunctionComplexity);

  // **Step 6: Check for total code line count**
  const totalLines = strategyCode.split('\n').length;
  if (totalLines > config.maxLineCount) {
    isValid = false;
    errors.push({
      type: 'CODE_COMPLEXITY',
      message: `Code is too long (${totalLines} lines).`,
      suggestion: `Reduce the code length to below ${config.maxLineCount} lines.`
    });
  }

  // **Step 7: Check for dangerous global access**
  checkDangerousGlobals(strategyCode, config.dangerousGlobals, errors);

  // Final validation status
  isValid = errors.length === 0;

  return {
    isValid,
    errors,
    warnings,
    functionAnalysis
  };
}

/** Helper Functions **/

// Step 1: Check for disallowed patterns
function checkDisallowedPatterns(code, patterns, errors) {
  const regex = new RegExp(`\\b(${patterns})\\b`, 'g');
  const matches = code.match(regex);
  if (matches) {
    for (const pattern of matches) {
      errors.push({
        type: 'SECURITY_RISK',
        message: `Usage of "${pattern}" is not allowed.`,
        suggestion: `Remove or replace "${pattern}".`
      });
    }
  }
}

// Step 2: Check for infinite loops
function checkInfiniteLoops(code, errors) {
  const infiniteLoopPatterns = [/while\s*\(\s*true\s*\)/, /for\s*\(\s*;\s*;\s*\)/];
  for (const pattern of infiniteLoopPatterns) {
    if (pattern.test(code)) {
      errors.push({
        type: 'INFINITE_LOOP',
        message: 'Infinite loop detected (e.g., while(true) or for(;;)).',
        suggestion: 'Add proper termination conditions to loops.'
      });
    }
  }
}

function checkMissingSemicolons(code, errors) {
  const lines = code.split('\n');
  lines.forEach((line, index) => {
    const trimmedLine = line.trim();

    // Ignore empty lines and comments
    if (!trimmedLine || trimmedLine.startsWith('//')) return;

    // Allow lines ending with a colon or part of a multi-line expression
    if (trimmedLine.endsWith(';') || trimmedLine.endsWith('{') || trimmedLine.endsWith('}') || trimmedLine.endsWith(':')) {
      return;
    }

    // Flag as missing semicolon only if it's a valid standalone statement
    if (
      !trimmedLine.includes('function') && 
      !trimmedLine.includes('=>') &&
      !trimmedLine.match(/[\?\:]\s*$/) // Allow ternary operators spanning lines
    ) {
      errors.push({
        type: 'SYNTAX_ERROR',
        message: `Missing semicolon at line ${index + 1}.`,
        line: index + 1,
        lineContent: trimmedLine
      });
    }
  });
}

// Step 3: Check for missing semicolons
function xcheckMissingSemicolons(code, errors) {
  const lines = code.split('\n');
  lines.forEach((line, index) => {
    const trimmedLine = line.trim();
    if (
      trimmedLine &&
      !trimmedLine.startsWith('//') && // Ignore comments
      !trimmedLine.includes('function') && // Ignore function declarations
      !trimmedLine.endsWith(';') // Check for missing semicolon
    ) {
      errors.push({
        type: 'SYNTAX_ERROR',
        message: `Missing semicolon at line ${index + 1}.`,
        line: index + 1,
        lineContent: trimmedLine
      });
    }
  });
}

// Step 4: Check for required functions
function checkRequiredFunctions(code, requiredFunctions, errors) {
  const requiredFunctionsList = requiredFunctions.split('|');
  const functionRegex = new RegExp(`function\\s+(${requiredFunctions})\\s*\\(`, 'g');
  const foundFunctions = new Set();

  let match;
  while ((match = functionRegex.exec(code)) !== null) {
    foundFunctions.add(match[1]);
  }

  for (const func of requiredFunctionsList) {
    if (!foundFunctions.has(func)) {
      errors.push({
        type: 'MISSING_FUNCTION',
        message: `Missing required function: "${func}".`,
        suggestion: `Consider adding the function "${func}".`
      });
    }
  }
}

// Step 5: Analyze functions for complexity
function analyzeFunctions(code, functionAnalysis, warnings, maxComplexity) {
  const functionRegex = /function\s+(\w+)\s*\(([^)]*)\)\s*{([\s\S]*?)}/g;
  let match;

  while ((match = functionRegex.exec(code)) !== null) {
    const [, funcName, params, body] = match;
    const lineCount = body.split('\n').length;
    const complexity = calculateCyclomaticComplexity(body);

    functionAnalysis[funcName] = {
      name: funcName,
      params: params.split(',').map((p) => p.trim()).filter(Boolean),
      lineCount,
      complexity
    };

    // Warn about long or complex functions
    if (lineCount > 50) {
      warnings.push({
        type: 'FUNCTION_COMPLEXITY',
        message: `Function "${funcName}" is too long (${lineCount} lines).`,
        suggestion: 'Consider breaking it into smaller functions.'
      });
    }
    if (complexity > maxComplexity) {
      warnings.push({
        type: 'FUNCTION_COMPLEXITY',
        message: `Function "${funcName}" has high complexity (${complexity}).`,
        suggestion: 'Reduce conditional logic and extract reusable methods.'
      });
    }
  }
}

// Helper: Calculate cyclomatic complexity
function calculateCyclomaticComplexity(body) {
  let complexity = 1; // Start with 1 for the function itself
  const keywords = 'if|else|while|for|switch|case|&&|\\|\\||\\?:';
  const regex = new RegExp(`\\b(${keywords})\\b`, 'g');
  const matches = body.match(regex) || [];
  return complexity + matches.length;
}

// Step 7: Check for dangerous global access
function checkDangerousGlobals(code, globals, errors) {
  const regex = new RegExp(`\\b(${globals})\\b`, 'g');
  const matches = code.match(regex);
  if (matches) {
    for (const global of matches) {
      errors.push({
        type: 'SECURITY_RISK',
        message: `Usage of dangerous global access: "${global}".`,
        suggestion: 'Avoid direct global object access.'
      });
    }
  }
}

export default validateCode;