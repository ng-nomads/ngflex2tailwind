/** Converts fxLayoutGap to a Tailwind gap class. Only the first word of the value is used. */
const { readDirective, addTernaryNote, setNgClass } = require('../shared/element-helpers');
const { extractTernaryValues } = require('../ternary/extract-ternary-values');

function buildGapClass(value) {
  return `gap-[${value.split(' ')[0]}]`;
}

function convertTernaryGap($, elem, value) {
  addTernaryNote($, elem, value);
  const ternary = extractTernaryValues(value);
  setNgClass($, elem, ternary.condition.trim(), buildGapClass(ternary.truthy), buildGapClass(ternary.falsy));
}

function convertFxLayoutGap($) {
  $('[fxLayoutGap], [\\[fxLayoutGap\\]]').each((index, elem) => {
    const value = readDirective($, elem, 'fxLayoutGap');
    if (value.includes('?')) convertTernaryGap($, elem, value);
    else $(elem).addClass(buildGapClass(value));
    $(elem).removeAttr('fxLayoutGap [fxLayoutGap]');
  });
}

module.exports = { convertFxLayoutGap };
