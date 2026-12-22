/** Parses an HTML template, converts every Flex Layout directive and returns the HTML. */
const cheerio = require('cheerio');
const { convertFxLayout, markResponsiveFxLayout } = require('./fx-layout');
const { convertFxLayoutAlign } = require('./fx-layout-align');
const { convertFxLayoutGap } = require('./fx-layout-gap');
const { convertFxFlex } = require('./fx-flex');
const { convertFxFill } = require('./fx-fill');

function convertTemplate(contents) {
  const $ = cheerio.load(contents, {
    xmlMode: true,
    decodeEntities: false,
    normalizeWhitespace: false,
    selfClosingTags: false,
  });
  convertFxLayout($);
  markResponsiveFxLayout($);
  convertFxLayoutAlign($);
  convertFxLayoutGap($);
  convertFxFlex($);
  convertFxFill($);
  return $.html({ xmlMode: true });
}

module.exports = { convertTemplate };
