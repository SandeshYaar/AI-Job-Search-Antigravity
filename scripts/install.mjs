#!/usr/bin/env node
/**
 * Cross-platform installer for ai-job-search-antigravity.
 * Copies the plugin bundle into ~/.gemini/config/plugins/ai-job-search-antigravity
 * (or a workspace .agents/plugins/ directory when --project <path> is passed).
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const PLUGIN_DIR_NAME = 'ai-job-search-antigravity';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const COPY_ITEMS = [
  'plugin.json',
  'LICENSE',
  'NOTICE',
  'CREDITS.md',
  'README.md',
  'assets',
  'skills',
  'agents',
  'tools',
  'salary_lookup.py',
  'cv',
  'cover_letters',
  'templates',
  'documents',
  'docs',
];

/**
 * Parse CLI arguments.
 * @param {string[]} argv
 * @returns {{ force: boolean, dryRun: boolean, projectDir: string | null }}
 */
function parseArgs(argv) {
  let force = false;
  let dryRun = false;
  let projectDir = null;
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--force' || arg === '-f') {
      force = true;
    } else if (arg === '--dry-run') {
      dryRun = true;
    } else if (arg === '--project' && argv[i + 1]) {
      projectDir = path.resolve(argv[i + 1]);
      i += 1;
    } else {
      throw new Error(`Unknown argument: ${arg}`);
    }
  }
  return { force, dryRun, projectDir };
}

/**
 * Install the plugin bundle to its target directory.
 * @returns {Promise<void>}
 */
async function main() {
  const { force, dryRun, projectDir } = parseArgs(process.argv.slice(2));
  const targetBase = projectDir
    ? path.join(projectDir, '.agents', 'plugins')
    : path.join(os.homedir(), '.gemini', 'config', 'plugins');
  const dest = path.join(targetBase, PLUGIN_DIR_NAME);

  if (fs.existsSync(dest) && !force) {
    throw new Error(`Target already exists: ${dest} (pass --force to overwrite)`);
  }

  if (dryRun) {
    console.log(`[dry-run] Would install ${PLUGIN_DIR_NAME} -> ${dest}`);
    return;
  }

  fs.rmSync(dest, { recursive: true, force: true });
  fs.mkdirSync(dest, { recursive: true });

  for (const item of COPY_ITEMS) {
    const srcPath = path.join(ROOT, item);
    if (!fs.existsSync(srcPath)) continue;
    fs.cpSync(srcPath, path.join(dest, item), { recursive: true });
  }

  console.log(`Installed ${PLUGIN_DIR_NAME} to ${dest}`);
  console.log('Restart Antigravity or reload plugins to activate it.');
}

main().catch((err) => {
  console.error(`Install failed: ${err.message}`);
  process.exit(1);
});
