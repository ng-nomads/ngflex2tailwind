/** Splits a ternary text on " ? " and " : ". Returns null when it has no ternary shape. */
function parseTernary(expr) {
  const parts = expr.split(/\s\?\s/);
  if (parts.length < 2) return null;
  const rest = parts.slice(1).join(' ? ');
  const subparts = rest.split(/\s:\s/);
  if (subparts.length < 2) return null;
  return {
    condition: parts[0].trim(),
    truthy: subparts[0].trim().replace(/^['"]|['"]$/g, ''),
    falsy: subparts.slice(1).join(' : ').trim().replace(/^['"]|['"]$/g, ''),
  };
}

module.exports = { parseTernary };
