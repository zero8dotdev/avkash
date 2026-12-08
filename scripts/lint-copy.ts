/**
 * lint-copy — keeps launch copy honest.
 *
 * 1. Puffery: public copy (README.md, plus every .md in the launch kit if present) must contain zero
 *    banned words. A line containing `lint-copy-ignore` is skipped.
 * 2. Claims ledger: if the launch kit is present, every `path:line` evidence reference in its
 *    claims.md must point at a file and line that exist in this repo.
 *
 * The launch kit is kept outside this public repo. Point at it with LAUNCH_DIR:
 *   LAUNCH_DIR=../avkash-launch pnpm lint:copy
 * Without LAUNCH_DIR (e.g. in CI) only README.md is checked.
 *
 * Run: bun scripts/lint-copy.ts   (exit 1 on any violation)
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';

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

const LAUNCH_DIR = process.env.LAUNCH_DIR ? resolve(process.env.LAUNCH_DIR) : null;
if (LAUNCH_DIR && !existsSync(LAUNCH_DIR)) {
  console.error(`lint-copy: LAUNCH_DIR not found: ${LAUNCH_DIR}`);
  process.exit(1);
}
const copyFiles = [join(ROOT, 'README.md'), ...(LAUNCH_DIR ? walk(LAUNCH_DIR) : [])];
const errors: string[] = [];

for (const file of copyFiles) {
  readFileSync(file, 'utf8')
    .split('\n')
    .forEach((line, i) => {
      if (line.includes('lint-copy-ignore')) return;
      const m = line.match(BANNED_RE);
      if (m) errors.push(`${relative(process.cwd(), file)}:${i + 1}  puffery "${m[1]}"`);
    });
}

let refs = 0;
const ledger = LAUNCH_DIR ? join(LAUNCH_DIR, 'claims.md') : null;
if (ledger && existsSync(ledger)) {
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
} else if (ledger) {
  errors.push(`claims.md missing in ${LAUNCH_DIR}`);
}

if (errors.length) {
  console.error(`lint-copy: ${errors.length} problem(s)\n` + errors.map((e) => `  ${e}`).join('\n'));
  process.exit(1);
}
console.log(
  `lint-copy: ${copyFiles.length} copy files clean` +
    (ledger ? `, ${refs} claim evidence refs resolve` : ' (no LAUNCH_DIR: README only)')
);
