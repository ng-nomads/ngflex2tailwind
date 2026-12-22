/** Converts fxFill and fxFlexFill to full size Tailwind classes. */
function convertFxFill($) {
  $('[fxFill], [fxFlexFill], [\\[fxFlexFill\\]], [\\[fxFill\\]]').each((index, elem) => {
    $(elem).before('\n<!-- TODO: Ngnomads:  Check conversion below, compare with git diff -->\n');
    $(elem).removeAttr('fxFlexFill [fxFlexFill] fxFill [fxFill]');
    $(elem).addClass('w-full h-full min-w-full min-h-full box-border');
  });
}

module.exports = { convertFxFill };
