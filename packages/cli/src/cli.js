import { readFileSync } from 'node:fs';
import { findComponent, formatList, searchComponents, setup } from './docs.js';
import { init } from './init.js';
import { serve } from './mcp.js';

const { version } = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));

const HELP = `heyomyui ${version}

  npx heyomyui init              Install the packages and set up coding agents
      --dry-run                  Show what would change
      --skip-install             Only set up coding agents
      --skip-agents              Only install the packages
  npx heyomyui list [purpose]    Find a component, for example: list confirm
  npx heyomyui docs <component>  Print its props and examples as Markdown
  npx heyomyui mcp               Start the MCP server for coding agents`;

export async function run(args, log = console.log, folder = process.cwd()) {
  const [command, ...rest] = args;
  switch (command) {
    case 'init': {
      const known = ['--dry-run', '--skip-install', '--skip-agents'];
      const unknown = rest.find((flag) => !known.includes(flag));
      if (unknown) {
        log(`Unknown option: ${unknown}\n\n${HELP}`);
        return 1;
      }
      const code = init({
        folder,
        log,
        dryRun: rest.includes('--dry-run'),
        install: !rest.includes('--skip-install'),
        agents: !rest.includes('--skip-agents'),
      });
      if (code === 0) log(`\nLast step: add the styles and provider to your app.\n\n${setup}`);
      return code;
    }
    case 'list': {
      const matches = searchComponents(rest.join(' '));
      log(matches.length > 0 ? formatList(matches) : 'Nothing found. Try a broader word.');
      return matches.length > 0 ? 0 : 1;
    }
    case 'docs': {
      const component = findComponent(rest.join(' '));
      log(component?.markdown ?? 'No such component. Run "npx heyomyui list" to see them all.');
      return component ? 0 : 1;
    }
    case 'mcp':
      await serve(version);
      return 0;
    case '--version':
      log(version);
      return 0;
    case undefined:
    case 'help':
    case '--help':
      log(HELP);
      return 0;
    default:
      log(`Unknown command: ${command}\n\n${HELP}`);
      return 1;
  }
}
