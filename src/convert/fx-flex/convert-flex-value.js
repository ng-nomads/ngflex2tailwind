/** Converts one fxFlex value, such as "30%" or "1 1 auto", to a Tailwind flex class. */
const { stripSingleQuotes } = require('../ternary/strip-quotes');

function hasUnit(text) {
  return text.includes('%') || text.includes('px') || text.includes('rem');
}

function convertThreeWords([grow, shrink, basis]) {
  const unit = /(%|px|rem)$/.test(basis) || basis === 'auto' ? '' : '%';
  return `flex-[${grow}_${shrink}_${basis}${unit}]`;
}

function convertSingleValue(value) {
  if (value === 'auto') return 'flex-[1_1_auto]';
  if (value === '') return '';
  if (value === 'none') return 'flex-[0_0_auto]';
  if (value === 'grow' || value === '100') return 'flex-[1_1_100%]';
  if (hasUnit(value)) return `flex-[1_1_${value}]`;
  return `flex-[1_1_${value}%]`;
}

function convertFlexValue(flexValue) {
  const value = stripSingleQuotes(flexValue).trim();
  const words = value.split(/\s+/).filter(Boolean);
  return words.length === 3 ? convertThreeWords(words) : convertSingleValue(value);
}

module.exports = { convertFlexValue };
