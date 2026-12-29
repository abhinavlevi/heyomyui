import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

const PACKAGES = ['@heyomyui/ui', '@heyomyui/themes'];
const START = '<!-- heyomyui:start -->';
const END = '<!-- heyomyui:end -->';

const NOTES = `${START}
## heyomyui

This project uses heyomyui for its React interface.

- Import components from \`@heyomyui/ui\`. Read the docs of a component before using it: call
  \`get_component\` on the \`heyomyui\` MCP server, or run \`npx heyomyui docs <name>\`.
- Not sure which one fits? Call \`search_components\`, or run \`npx heyomyui list <purpose>\`.
- Style with \`--hy-*\` CSS custom properties, not fixed colors, so light and dark both work.
- Prefer an existing component over building a new one.
${END}`;

const LOCKFILES = [
  ['pnpm-lock.yaml', 'pnpm'],
  ['yarn.lock', 'yarn'],
  ['bun.lock', 'bun'],
  ['bun.lockb', 'bun'],
  ['package-lock.json', 'npm'],
];

/** The nearest lockfile decides, looking up through parent folders for monorepos. */
export function detectPackageManager(folder) {
  for (let current = folder; ; current = dirname(current)) {
    const match = LOCKFILES.find(([file]) => existsSync(join(current, file)));
    if (match) return match[1];
    if (dirname(current) === current) return 'npm';
  }
}

export const installArgs = (manager) => [manager === 'npm' ? 'install' : 'add', ...PACKAGES];

/** Adds the notes, or replaces the ones from an earlier run. Leaves everything else alone. */
export function addNotes(content) {
  const start = content.indexOf(START);
  const end = content.indexOf(END);
  if (start !== -1 && end > start) {
    return content.slice(0, start) + NOTES + content.slice(end + END.length);
  }
  return content.trim() ? `${content.trimEnd()}\n\n${NOTES}\n` : `${NOTES}\n`;
}

/** Adds the MCP server to a .mcp.json file, and keeps the servers that are already there. */
export function addServer(content) {
  const config = content.trim() ? JSON.parse(content) : {};
  config.mcpServers = {
    ...config.mcpServers,
    heyomyui: { command: 'npx', args: ['-y', 'heyomyui', 'mcp'] },
  };
  return `${JSON.stringify(config, null, 2)}\n`;
}

export function init({ folder, dryRun, install, agents, log }) {
  if (!existsSync(join(folder, 'package.json'))) {
    log('No package.json here. Run this in the folder of your React app.');
    return 1;
  }

  if (install) {
    const manager = detectPackageManager(folder);
    const args = installArgs(manager);
    log(`${dryRun ? 'Would run' : 'Running'}: ${manager} ${args.join(' ')}`);
    if (!dryRun) {
      // Windows needs a shell to find these commands. Every argument is a constant.
      const shell = process.platform === 'win32';
      const { status } = spawnSync(manager, args, { cwd: folder, stdio: 'inherit', shell });
      if (status !== 0) {
        log('The install failed, so nothing else was changed.');
        return 1;
      }
    }
  }

  if (agents) {
    const read = (file) => {
      const path = join(folder, file);
      return existsSync(path) ? readFileSync(path, 'utf8') : '';
    };
    const existing = ['AGENTS.md', 'CLAUDE.md'].filter((file) => existsSync(join(folder, file)));
    const changes = (existing.length > 0 ? existing : ['AGENTS.md']).map((file) => [
      file,
      addNotes(read(file)),
    ]);
    try {
      changes.push(['.mcp.json', addServer(read('.mcp.json'))]);
    } catch {
      log('Skipped .mcp.json, because it is not valid JSON.');
    }
    for (const [file, content] of changes) {
      log(`${dryRun ? 'Would write' : 'Wrote'}: ${file}`);
      if (!dryRun) writeFileSync(join(folder, file), content);
    }
  }
  return 0;
}
