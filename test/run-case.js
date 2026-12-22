/** Runs the CLI in a temp copy of one golden case and returns a text snapshot. */
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');

const goldenDir = path.join(__dirname, 'golden');
const binFile = path.join(__dirname, '..', 'src', 'flex2tw.js');
const version = require('../package.json').version;

function listFiles(dir, base = dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? listFiles(full, base) : [path.relative(base, full)];
  });
}

/** Git ignores folders named node_modules, so the golden cases store them as _node_modules. */
function restoreNodeModules(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const full = path.join(dir, entry.name);
    restoreNodeModules(full);
    if (entry.name === '_node_modules') fs.renameSync(full, path.join(dir, 'node_modules'));
  }
}

function normalizeLines(text, root) {
  return text.split(root).join('<ROOT>').split(version).join('<VERSION>').split('\n')
    .filter((line) => line && !/^\s+at /.test(line)).sort();
}

function snapshotFiles(root) {
  return listFiles(root).filter((file) => file !== 'case.json').sort()
    .map((file) => `=== ${file}\n${fs.readFileSync(path.join(root, file), 'utf8')}`);
}

function runCase(name) {
  const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'flex2tw-')));
  fs.cpSync(path.join(goldenDir, name), root, { recursive: true });
  restoreNodeModules(root);
  const { args } = JSON.parse(fs.readFileSync(path.join(root, 'case.json'), 'utf8'));
  const run = spawnSync('node', [binFile, ...args], { cwd: root, encoding: 'utf8' });
  const out = normalizeLines(run.stdout, root).map((line) => `out: ${line}`);
  const err = normalizeLines(run.stderr, root).map((line) => `err: ${line}`);
  const lines = [...out, ...err, `exit: ${run.status}`, ...snapshotFiles(root)];
  fs.rmSync(root, { recursive: true });
  return lines.join('\n') + '\n';
}

function listCases() {
  return fs.readdirSync(goldenDir).filter((name) => fs.existsSync(path.join(goldenDir, name, 'case.json')));
}

module.exports = { runCase, listCases };
