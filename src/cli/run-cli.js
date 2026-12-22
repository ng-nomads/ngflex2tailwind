/** Runs the migration: read options, find HTML files, convert and write each file. */
const { readOptions } = require('./read-options');
const { buildGlobPattern, findHtmlFiles } = require('../scan/find-html-files');
const { migrateHtmlFile } = require('./migrate-html-file');

async function migrateAllFiles(pattern) {
  try {
    const templates = await findHtmlFiles(pattern);
    for (const templatePath of templates) {
      await migrateHtmlFile(templatePath);
    }
    console.log('Processing completed');
  } catch (error) {
    console.error('Error processing templates:', error);
  }
}

function runCli() {
  const options = readOptions(process.argv);
  const pattern = buildGlobPattern(options.path, options.recursive);
  migrateAllFiles(pattern).then(() => {
    console.log('Migration completed successfully.');
  });
}

module.exports = { runCli };
