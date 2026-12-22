/** Reads one HTML file, converts its Flex Layout directives and saves it in place. */
const fs = require('fs').promises;
const { convertTemplate } = require('../convert/convert-template');
const { fixSelfClosingTags } = require('../write/fix-self-closing-tags');

async function migrateHtmlFile(templatePath) {
  console.info(`Processing file: ${templatePath}`);
  const contents = await fs.readFile(templatePath, 'utf8');
  const html = fixSelfClosingTags(convertTemplate(contents));
  await fs.writeFile(templatePath, html, { encoding: 'utf-8' });
}

module.exports = { migrateHtmlFile };
