/** Converts fxLayout to Tailwind classes and flags responsive fxLayout for manual work. */
const { readDirective, addTernaryNote, setNgClass } = require('../shared/element-helpers');
const { extractTernaryValues } = require('../ternary/extract-ternary-values');
const { normalizeCondition } = require('../ternary/normalize-condition');
const { stripSingleQuotes } = require('../ternary/strip-quotes');

const LAYOUT_MAP = {
  'row': 'flex-row',
  'column': 'flex-col',
  'row wrap': 'flex-row flex-wrap',
  'wrap row': 'flex-row flex-wrap',
  'column wrap': 'flex-col flex-wrap',
  'wrap column': 'flex-col flex-wrap',
  'row-reverse': 'flex-row-reverse',
  'column-reverse': 'flex-col-reverse',
};

function buildLayoutClass(value) {
  const layout = stripSingleQuotes(value).trim();
  return `flex ${LAYOUT_MAP[layout] || ''}`.trim();
}

function convertTernaryLayout($, elem, value) {
  addTernaryNote($, elem, value);
  const ternary = extractTernaryValues(value);
  const condition = normalizeCondition(ternary.condition);
  setNgClass($, elem, condition, buildLayoutClass(ternary.truthy), buildLayoutClass(ternary.falsy));
}

function convertFxLayout($) {
  $('[fxLayout], [\\[fxLayout\\]]').each((index, elem) => {
    const value = readDirective($, elem, 'fxLayout');
    if (value && value.includes('?')) {
      convertTernaryLayout($, elem, value);
    } else {
      $(elem).addClass(`flex ${LAYOUT_MAP[value]}`);
    }
    $(elem).removeAttr('fxLayout [fxLayout]');
  });
}

function markResponsiveFxLayout($) {
  $('[fxLayout\\.sm], [fxLayout\\.xs], [fxLayout\\.md], [fxLayout\\.lg], [fxLayout\\.xl]').each((index, elem) => {
    $(elem).before('\n<!-- TODO: Ngnomads:  Responsive API migration not handled -->\n');
  });
}

module.exports = { convertFxLayout, markResponsiveFxLayout };
