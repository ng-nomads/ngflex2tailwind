/** Reads an existing [ngClass] ternary on an element, so a converter can merge into it. */
const { parseTernary } = require('./parse-ternary');

function stripBrackets(text) {
  const expr = text.trim();
  return expr.startsWith('[') && expr.endsWith(']') ? expr.slice(1, -1) : expr;
}

/** Returns { expr, parsed } for the element's [ngClass], or null when it has none. */
function readExistingNgClass($, elem) {
  const existing = $(elem).attr('[ngClass]');
  if (!existing) return null;
  const expr = stripBrackets(existing);
  return { expr, parsed: parseTernary(expr) };
}

module.exports = { readExistingNgClass };
