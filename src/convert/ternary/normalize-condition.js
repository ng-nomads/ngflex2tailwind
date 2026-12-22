/** Removes the wrapping parentheses from a condition. */
function normalizeCondition(condition) {
  const text = condition.trim();
  if (text.startsWith('(') && text.endsWith(')')) {
    return text.slice(1, -1).trim();
  }
  return text;
}

module.exports = { normalizeCondition };
