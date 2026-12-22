/** Removes a single quote from the start and the end of a text. */
function stripSingleQuotes(input) {
  return input.replace(/^'|'$/g, '');
}

module.exports = { stripSingleQuotes };
