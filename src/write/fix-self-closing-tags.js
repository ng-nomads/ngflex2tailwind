/** Changes `<img></img>` style output of known void tags into `<img />`. */
const VOID_TAGS = ['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'keygen', 'link', 'meta', 'param', 'source', 'track', 'wbr'];

function fixSelfClosingTags(html) {
  return VOID_TAGS.reduce((result, tag) => {
    const regex = new RegExp(`<(${tag})(\\s[^>]*?)?>\\s*<\\/\\1>`, 'gi');
    return result.replace(regex, '<$1$2 />');
  }, html);
}

module.exports = { fixSelfClosingTags };
