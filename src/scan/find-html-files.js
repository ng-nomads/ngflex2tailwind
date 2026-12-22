/** Builds the glob pattern for the HTML files and finds them. */
const path = require('path');
const { glob } = require('glob');

function buildGlobPattern(inputPath, recursive) {
  const folder = inputPath ? path.resolve(inputPath) : '.';
  return recursive === 'true' ? `${folder}/**/*.html` : `${folder}/*.html`;
}

function findHtmlFiles(pattern) {
  return glob(pattern, { ignore: 'node_modules/**' });
}

module.exports = { buildGlobPattern, findHtmlFiles };
