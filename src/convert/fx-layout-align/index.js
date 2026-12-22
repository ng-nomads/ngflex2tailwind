/** Converts fxLayoutAlign to Tailwind classes. Merges into an existing [ngClass] ternary. */
const { readDirective, addTernaryNote, setNgClass } = require('../shared/element-helpers');
const { extractTernaryValues } = require('../ternary/extract-ternary-values');
const { normalizeCondition } = require('../ternary/normalize-condition');
const { stripSingleQuotes } = require('../ternary/strip-quotes');
const { readExistingNgClass } = require('../ternary/existing-ng-class');
const { readMainAxis, readCrossAxis } = require('./align-map');

function splitWords(text) {
  return text.split(/\s+/).filter(Boolean);
}

function buildTernaryAlignClass(text) {
  const words = splitWords(stripSingleQuotes(text).trim());
  if (!words.length) return '';
  const cross = words[1] ? ' ' + readCrossAxis(words[1]) : '';
  return (readMainAxis(words[0]) + cross).trim();
}

function mergeIntoNgClass($, elem, condition, truthyAlign, falsyAlign) {
  const existing = readExistingNgClass($, elem);
  if (!existing) {
    setNgClass($, elem, condition, `flex${truthyAlign ? ' ' : ''}${truthyAlign}`, `flex${falsyAlign ? ' ' : ''}${falsyAlign}`);
  } else if (existing.parsed && existing.parsed.condition === condition) {
    const { truthy, falsy } = existing.parsed;
    setNgClass($, elem, condition, (truthy + (truthyAlign ? ' ' + truthyAlign : '')).trim(), (falsy + (falsyAlign ? ' ' + falsyAlign : '')).trim());
  } else {
    $(elem).attr('[ngClass]', `[${existing.expr}]`);
  }
}

function convertTernaryAlign($, elem, value) {
  addTernaryNote($, elem, value);
  const ternary = extractTernaryValues(value);
  const condition = normalizeCondition(ternary.condition);
  mergeIntoNgClass($, elem, condition, buildTernaryAlignClass(ternary.truthy), buildTernaryAlignClass(ternary.falsy));
}

function convertPlainAlign($, elem, value) {
  const words = splitWords(value.replace(/'/g, ''));
  $(elem).addClass(`flex ${readMainAxis(words[0])} ${readCrossAxis(words[1])}`.trim());
}

function convertFxLayoutAlign($) {
  $('[fxLayoutAlign], [\\[fxLayoutAlign\\]]').each((index, elem) => {
    const value = readDirective($, elem, 'fxLayoutAlign');
    if (value && value.includes('?')) convertTernaryAlign($, elem, value);
    else convertPlainAlign($, elem, value);
    $(elem).removeAttr('fxLayoutAlign [fxLayoutAlign]');
  });
}

module.exports = { convertFxLayoutAlign };
