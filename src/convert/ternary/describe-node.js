/** Turns parts of a parsed expression back into source text. */

function describeMember(node, source) {
  const object = describeValue(node.object, source);
  const property = node.property.name || describeValue(node.property, source);
  return `${object}${node.optional ? '?.' : '.'}${property}`;
}

function describeValue(node, source) {
  if (node.type === 'Identifier') return node.name;
  if (node.type === 'Literal') return node.raw;
  if (node.type === 'MemberExpression') return describeMember(node, source);
  if (node.type === 'CallExpression') {
    const args = node.arguments.map((arg) => describeValue(arg, source)).join(', ');
    return `${describeValue(node.callee, source)}(${args})`;
  }
  return source.substring(node.range[0], node.range[1]);
}

function describeTest(node, source) {
  if (node.type === 'BinaryExpression') {
    return `${describeValue(node.left, source)} ${node.operator} ${describeValue(node.right, source)}`;
  }
  if (node.type === 'ChainExpression') return describeValue(node.expression, source);
  if (node.type === 'MemberExpression') return describeMember(node, source);
  return describeValue(node, source);
}

module.exports = { describeValue, describeTest };
