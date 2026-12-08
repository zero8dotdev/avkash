/**
 * lint-copy — keeps launch copy honest.
 *
 * 1. Puffery: public copy (README.md, docs/launch/**) must contain zero banned words.
 *    A line containing `lint-copy-ignore` is skipped (used only where the list itself is documented).
 * 2. Claims ledger: every `path:line` evidence reference in docs/launch/claims.md must point at a
 *    file that exists and a line that exists. A claim whose evidence moved or vanished fails CI.
 *
 * Run: bun scripts/lint-copy.ts   (exit 1 on any violation)
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT = join(import.meta.dir, '..');

const BANNED = [
  'powerful',
  'seamless',
  'seamlessly',
  'robust',
  'world-class',
  'best-in-class',
  'revolutionary',
  'cutting-edge',
  'next-gen',
  'next-generation',
  'game-changer',
  'game-changing',
  'effortless',
  'effortlessly',
  'AI-powered',
  'blazing',
  'supercharge',
  'unleash',
  'leverage',
  'synergy',
  'enterprise-grade',
  'state-of-the-art',
];
const BANNED_RE = new RegExp(`(?<![\\w-])(${BANNED.map((w) => w.replace(/-/g, '\\-')).join('|')})(?![\\w-])`, 'i');

function walk(dir: string): string[] {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : p.endsWith('.md') ? [p] : [];
  });
}

const copyFiles = [join(ROOT, 'README.md'), ...walk(join(ROOT, 'docs/launch'))];
const errors: string[] = [];

for (const file of copyFiles) {
  readFileSync(file, 'utf8')
    .split('\n')
    .forEach((line, i) => {
      if (line.includes('lint-copy-ignore')) return;
      const m = line.match(BANNED_RE);
      if (m) errors.push(`${relative(ROOT, file)}:${i + 1}  puffery "${m[1]}"`);
    });
}

const ledger = join(ROOT, 'docs/launch/claims.md');
let refs = 0;
if (existsSync(ledger)) {
  const EVIDENCE_RE = /`((?:apps|packages|docs|scripts|docker)\/[\w./@-]+\.\w+)(?::(\d+))?`/g;
  for (const [, path, line] of readFileSync(ledger, 'utf8').matchAll(EVIDENCE_RE)) {
    refs++;
    const abs = join(ROOT, path);
    if (!existsSync(abs)) {
      errors.push(`claims.md  evidence file missing: ${path}`);
      continue;
    }
    if (line) {
      const lines = readFileSync(abs, 'utf8').split('\n').length;
      if (Number(line) > lines) errors.push(`claims.md  ${path}:${line} past end of file (${lines} lines)`);
    }
  }
  if (refs === 0) errors.push('claims.md  no evidence references found');
} else {
  errors.push('docs/launch/claims.md missing');
}

if (errors.length) {
  console.error(`lint-copy: ${errors.length} problem(s)\n` + errors.map((e) => `  ${e}`).join('\n'));
  process.exit(1);
}
console.log(`lint-copy: ${copyFiles.length} copy files clean, ${refs} claim evidence refs resolve`);
