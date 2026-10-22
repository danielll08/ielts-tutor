/**
 * Robust JSON parser and repair utility for LLM-generated JSON.
 * Handles common LLM errors:
 * - Markdown fences (```json ... ```)
 * - Trailing commas before } or ]
 * - Unescaped raw newlines inside strings
 * - Unescaped internal double quotes inside strings
 * - Premature truncation / unclosed objects or arrays in proper reverse stack order
 */

export function parseAndRepairJSON<T = any>(rawInput: string): T {
  if (!rawInput || typeof rawInput !== 'string') {
    throw new Error('Empty response received from model.');
  }

  let text = rawInput.trim();

  // 1. Remove Markdown code block wrappers
  if (text.startsWith('```json')) {
    text = text.replace(/^```json\s*/i, '').replace(/\s*```$/, '');
  } else if (text.startsWith('```')) {
    text = text.replace(/^```\s*/, '').replace(/\s*```$/, '');
  }

  // 2. Find outermost JSON object
  const firstBrace = text.indexOf('{');
  const lastBrace = text.lastIndexOf('}');

  if (firstBrace === -1) {
    throw new Error('No JSON object found in response.');
  }

  // Extract from first brace
  if (lastBrace > firstBrace) {
    text = text.substring(firstBrace, lastBrace + 1);
  } else {
    text = text.substring(firstBrace);
  }

  // Pass 1: Direct JSON.parse
  try {
    return JSON.parse(text);
  } catch (err1) {
    // Continue to repair strategies
  }

  // Pass 2: Clean trailing commas before } or ]
  let cleaned = text.replace(/,\s*([\]}])/g, '$1');
  try {
    return JSON.parse(cleaned);
  } catch (err2) {
    // Continue to advanced repair
  }

  // Pass 3: Fix unescaped control characters like literal newlines or tabs inside strings
  cleaned = cleaned.replace(/[\u0000-\u001F]+/g, (match) => {
    if (match === '\n') return '\\n';
    if (match === '\r') return '\\r';
    if (match === '\t') return '\\t';
    return '';
  });

  try {
    return JSON.parse(cleaned);
  } catch (err3) {
    // Continue
  }

  // Pass 4: Fix unescaped quotes inside string values
  // A quote is internal if it is not preceded by \ and not followed by a delimiter (, } ] :)
  let inString = false;
  let isEscaped = false;
  let fixedQuotes = '';

  for (let i = 0; i < cleaned.length; i++) {
    const char = cleaned[i];

    if (isEscaped) {
      fixedQuotes += char;
      isEscaped = false;
      continue;
    }

    if (char === '\\') {
      fixedQuotes += char;
      isEscaped = true;
      continue;
    }

    if (char === '"') {
      if (!inString) {
        inString = true;
        fixedQuotes += char;
      } else {
        // Look ahead to check if this quote ends the string
        const remaining = cleaned.slice(i + 1).trim();
        const nextChar = remaining.charAt(0);
        // Valid end-of-string characters in JSON: comma, colon, close bracket, close brace
        if (nextChar === ',' || nextChar === '}' || nextChar === ']' || nextChar === ':') {
          inString = false;
          fixedQuotes += char;
        } else {
          // Internal unescaped quote! Escape it
          fixedQuotes += '\\"';
        }
      }
      continue;
    }

    fixedQuotes += char;
  }

  try {
    return JSON.parse(fixedQuotes);
  } catch (err4) {
    // Continue to Pass 5: Truncation recovery
  }

  // Pass 5: Truncation Recovery (unclosed string, array, object)
  let working = fixedQuotes.trim();

  // If trailing comma at end, remove it
  working = working.replace(/,\s*$/, '');

  // Track opening brackets using a stack to close them in reverse order
  const stack: ('{' | '[')[] = [];
  let inStr = false;
  let esc = false;

  for (let i = 0; i < working.length; i++) {
    const c = working[i];
    if (esc) {
      esc = false;
      continue;
    }
    if (c === '\\') {
      esc = true;
      continue;
    }
    if (c === '"') {
      inStr = !inStr;
      continue;
    }
    if (!inStr) {
      if (c === '{' || c === '[') {
        stack.push(c);
      } else if (c === '}') {
        if (stack[stack.length - 1] === '{') stack.pop();
      } else if (c === ']') {
        if (stack[stack.length - 1] === '[') stack.pop();
      }
    }
  }

  // If inside an open string at cutoff, close it
  if (inStr) {
    working += '"';
  }

  // Remove any trailing comma or dangling colon before closing
  working = working.trim().replace(/,\s*$/, '').replace(/:\s*$/, ': null');

  // Pop stack in reverse order and close brackets
  while (stack.length > 0) {
    const openChar = stack.pop();
    if (openChar === '{') {
      working += '}';
    } else if (openChar === '[') {
      working += ']';
    }
  }

  try {
    return JSON.parse(working);
  } catch (finalErr: any) {
    throw new Error(
      `JSON assessment parser failed: ${finalErr.message}. Output was truncated or invalid. Snippet: ${text.slice(0, 300)}...`
    );
  }
}
