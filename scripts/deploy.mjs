// Mengirim isi dist/ ke branch gh-pages tanpa menyentuh branch kerja.
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const git = (...a) => execFileSync('git', a, { encoding: 'utf8', env: { ...process.env, GIT_INDEX_FILE: resolve('.git/index-pages') } }).trim();
writeFileSync('dist/.nojekyll', '');
git('read-tree', '--empty');
git('--work-tree=dist', 'add', '-A', '-f', '.');
const tree = git('write-tree');
let induk = [];
try { induk = ['-p', git('rev-parse', '--verify', '-q', 'refs/heads/gh-pages')]; } catch { /* rilis pertama */ }
const commit = git('commit-tree', tree, ...induk, '-m', `Rilis ${git('rev-parse', '--short', 'HEAD')}`);
git('update-ref', 'refs/heads/gh-pages', commit);
console.log(execFileSync('git', ['push', 'origin', 'gh-pages'], { encoding: 'utf8' }) || 'gh-pages terkirim');
