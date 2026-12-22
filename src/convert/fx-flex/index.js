/** Converts fxFlex to Tailwind classes. Merges into an existing [ngClass] ternary. */
const { readDirective, addTernaryNote, setNgClass } = require('../shared/element-helpers');
const { extractTernaryValues } = require('../ternary/extract-ternary-values');
const { normalizeCondition } = require('../ternary/normalize-condition');
const { readExistingNgClass } = require('../ternary/existing-ng-class');
const { convertFlexValue } = require('./convert-flex-value');

function buildFlexClass(value) {
  const flexClass = `${convertFlexValue(value)} box-border`;
  return value.includes('100%') ? `${flexClass} max-w-[100%]` : flexClass;
}

function convertTernaryFlex($, elem, value) {
  addTernaryNote($, elem, value);
  const ternary = extractTernaryValues(value);
  const condition = normalizeCondition(ternary.condition);
  let truthy = buildFlexClass(ternary.truthy);
  let falsy = buildFlexClass(ternary.falsy);
  const existing = readExistingNgClass($, elem);
  if (existing && existing.parsed && existing.parsed.condition === condition) {
    truthy = (existing.parsed.truthy + ' ' + truthy).trim();
    falsy = (existing.parsed.falsy + ' ' + falsy).trim();
  }
  setNgClass($, elem, condition, truthy, falsy);
}

function convertPlainFlex($, elem, value) {
  $(elem).addClass(`${convertFlexValue(value)} box-border`);
  if (value.includes('100%')) $(elem).addClass('max-w-[100%]');
}

function convertFxFlex($) {
  $('[fxFlex], [\\[fxFlex\\]]').each((index, elem) => {
    const value = readDirective($, elem, 'fxFlex');
    if (!value) $(elem).addClass('flex-[1_1_auto] box-border');
    else if (value.includes('?')) convertTernaryFlex($, elem, value);
    else convertPlainFlex($, elem, value);
    $(elem).removeAttr('fxFlex [fxFlex]');
  });
}

module.exports = { convertFxFlex };
