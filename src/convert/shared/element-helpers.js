/** Helpers that all directive converters share. */

/** Reads a plain or bound directive value, such as fxFlex or [fxFlex]. */
function readDirective($, elem, name) {
  return $(elem).attr(name) || $(elem).attr(`[${name}]`);
}

function addTernaryNote($, elem, value) {
  $(elem).before(`\n<!-- TODO: Ngnomads:  Ternary migration: ${value} -->\n`);
}

function setNgClass($, elem, condition, truthy, falsy) {
  $(elem).attr('[ngClass]', `[${condition} ? '${truthy}' : '${falsy}']`);
}

module.exports = { readDirective, addTernaryNote, setNgClass };
