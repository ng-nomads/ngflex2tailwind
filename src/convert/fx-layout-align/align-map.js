/** Maps fxLayoutAlign words to Tailwind classes for the main and cross axis. */
const ALIGN_MAP = {
  start: { mainAxis: 'justify-start', crossAxis: 'items-start' },
  end: { mainAxis: 'justify-end', crossAxis: 'items-end' },
  center: { mainAxis: 'justify-center', crossAxis: 'items-center' },
  'space-between': { mainAxis: 'justify-between', crossAxis: 'items-center' },
  'space-around': { mainAxis: 'justify-around', crossAxis: 'items-center' },
  'space-evenly': { mainAxis: 'justify-evenly', crossAxis: 'items-center' },
  stretch: { mainAxis: 'justify-start', crossAxis: 'items-stretch' },
  baseline: { mainAxis: 'justify-start', crossAxis: 'items-baseline' },
};

function readMainAxis(word) {
  return word && ALIGN_MAP[word] ? ALIGN_MAP[word].mainAxis : '';
}

function readCrossAxis(word) {
  return word && ALIGN_MAP[word] ? ALIGN_MAP[word].crossAxis : '';
}

module.exports = { readMainAxis, readCrossAxis };
