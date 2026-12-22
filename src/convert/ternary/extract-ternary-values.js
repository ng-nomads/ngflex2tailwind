/** Uses the TypeScript ESLint parser to read the condition and both values of a ternary. */
const { parse } = require('@typescript-eslint/parser');
const { describeValue, describeTest } = require('./describe-node');

function extractTernaryValues(expression) {
  const ast = parse(expression, { ecmaVersion: 'latest', sourceType: 'module' });
  const node = ast.body[0].expression;
  if (node.type !== 'ConditionalExpression') {
    throw new Error('Invalid ternary expression format');
  }
  return {
    condition: describeTest(node.test, expression).trim(),
    truthy: describeValue(node.consequent, expression).trim(),
    falsy: describeValue(node.alternate, expression).trim(),
  };
}

module.exports = { extractTernaryValues };
