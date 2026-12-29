import { createInterface } from 'node:readline';
import { components, findComponent, formatList, guides, searchComponents, setup } from './docs.js';

const PROTOCOL_VERSION = '2025-06-18';

const TOOLS = [
  {
    name: 'search_components',
    description:
      'Find heyomyui React components by name or purpose, such as "approve a tool" or "modal". Leave the query out to list all of them.',
    inputSchema: { type: 'object', properties: { query: { type: 'string' } } },
    run: ({ query }) => {
      const matches = searchComponents(query);
      return matches.length > 0
        ? formatList(matches)
        : `Nothing matches "${query}". Every component:\n${components.map((c) => c.name).join(', ')}`;
    },
  },
  {
    name: 'get_component',
    description:
      'Get the import, props, runnable examples, keyboard keys and accessibility notes of one heyomyui component. Read this before using it.',
    inputSchema: {
      type: 'object',
      properties: { name: { type: 'string', description: 'For example ToolCall' } },
      required: ['name'],
    },
    run: ({ name }) => {
      const component = findComponent(String(name ?? ''));
      if (!component) throw new Error(`No component is called "${name}". Try search_components.`);
      return component.markdown;
    },
  },
  {
    name: 'get_setup',
    description: 'Get the steps to install heyomyui, add its styles, and the rules for using it.',
    inputSchema: { type: 'object', properties: {} },
    run: () => setup,
  },
  {
    name: 'get_guides',
    description:
      'Get full working code for streaming agent events into an interface, and for an accessible form.',
    inputSchema: { type: 'object', properties: {} },
    run: () => guides,
  },
];

/** Answers one JSON-RPC message. Returns null for notifications, which get no answer. */
export function handle(message, version) {
  const { id, method, params } = message ?? {};
  if (id === undefined) return null;
  const reply = (result) => ({ jsonrpc: '2.0', id, result });
  const fail = (code, text) => ({ jsonrpc: '2.0', id, error: { code, message: text } });

  switch (method) {
    case 'initialize':
      return reply({
        protocolVersion: params?.protocolVersion ?? PROTOCOL_VERSION,
        capabilities: { tools: {} },
        serverInfo: { name: 'heyomyui', version },
      });
    case 'ping':
      return reply({});
    case 'tools/list':
      return reply({ tools: TOOLS.map(({ run: _run, ...tool }) => tool) });
    case 'tools/call': {
      const tool = TOOLS.find(({ name }) => name === params?.name);
      if (!tool) return fail(-32602, `Unknown tool: ${params?.name}`);
      try {
        return reply({ content: [{ type: 'text', text: tool.run(params.arguments ?? {}) }] });
      } catch (error) {
        return reply({ isError: true, content: [{ type: 'text', text: error.message }] });
      }
    }
    default:
      return fail(-32601, `Unknown method: ${method}`);
  }
}

/** Speaks MCP over stdin and stdout, one JSON message per line. */
export async function serve(version, input = process.stdin, output = process.stdout) {
  for await (const line of createInterface({ input })) {
    if (!line.trim()) continue;
    let answer;
    try {
      answer = handle(JSON.parse(line), version);
    } catch {
      answer = { jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Invalid JSON' } };
    }
    if (answer) output.write(`${JSON.stringify(answer)}\n`);
  }
}
