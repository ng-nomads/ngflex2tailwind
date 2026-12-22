/** Defines the command line options and reads them from the arguments. */
const program = require('commander');

function readOptions(argv) {
  program
    .version(require('../../package.json').version)
    .description('Migration tool for Angular Flex layout to Tailwind CSS')
    .option('-p, --path <path>', 'Path to folder containing HTML files')
    .option('-r, --recursive [value]', 'Recursively process sub-folders', 'true')
    .parse(argv);
  return program.opts();
}

module.exports = { readOptions };
