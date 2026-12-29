import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { run } from '../src/cli.js';
import { components, findComponent, searchComponents } from '../src/docs.js';
import { addNotes, addServer, detectPackageManager, installArgs } from '../src/init.js';

const temp = () => mkdtempSync(join(tmpdir(), 'heyomyui-'));

test('finds components by name and by what people call them', () => {
  assert.equal(findComponent('ToolCall').slug, 'tool-call');
  assert.equal(findComponent('tool call').slug, 'tool-call');
  assert.equal(findComponent('nope'), undefined);
  assert.equal(searchComponents('modal')[0].name, 'Dialog');
  assert.equal(searchComponents('approve a tool')[0].name, 'ToolCall');
  assert.equal(searchComponents('').length, components.length);
});

test('uses the package manager of the project, also from a nested folder', () => {
  const folder = temp();
  writeFileSync(join(folder, 'pnpm-lock.yaml'), '');
  assert.equal(detectPackageManager(join(folder, 'apps/web')), 'pnpm');
  assert.equal(installArgs('npm')[0], 'install');
  assert.equal(installArgs('yarn')[0], 'add');
});

test('keeps existing notes and does not repeat its own', () => {
  const once = addNotes('# My rules\n');
  assert.match(once, /^# My rules\n\n<!-- heyomyui:start -->/);
  assert.equal(addNotes(once), once);
});

test('keeps other MCP servers', () => {
  const { mcpServers } = JSON.parse(addServer('{"mcpServers":{"other":{"command":"x"}}}'));
  assert.deepEqual(Object.keys(mcpServers), ['other', 'heyomyui']);
});

test('init writes agent files, and leaves a broken .mcp.json alone', async () => {
  const folder = temp();
  const lines = [];
  const log = (line) => lines.push(line);
  assert.equal(await run(['init', '--skip-install'], log, folder), 1);

  writeFileSync(join(folder, 'package.json'), '{}');
  writeFileSync(join(folder, 'CLAUDE.md'), 'Hello');
  writeFileSync(join(folder, '.mcp.json'), '{ broken');
  assert.equal(await run(['init', '--skip-install'], log, folder), 0);
  assert.match(readFileSync(join(folder, 'CLAUDE.md'), 'utf8'), /^Hello\n\n<!-- heyomyui:start/);
  assert.equal(readFileSync(join(folder, '.mcp.json'), 'utf8'), '{ broken');
  assert.equal(await run(['init', '--nope'], log, folder), 1);
});

test('answers a coding agent over MCP', async () => {
  const bin = fileURLToPath(new URL('../bin/heyomyui.js', import.meta.url));
  const server = spawn(process.execPath, [bin, 'mcp']);
  const send = (message) => server.stdin.write(`${JSON.stringify(message)}\n`);
  send({ jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2025-03-26' } });
  send({ jsonrpc: '2.0', method: 'notifications/initialized' });
  send({ jsonrpc: '2.0', id: 2, method: 'tools/list' });
  const call = (id, name, args) =>
    send({ jsonrpc: '2.0', id, method: 'tools/call', params: { name, arguments: args } });
  call(3, 'get_component', { name: 'AgentGraph' });
  call(4, 'get_component', { name: 'Missing' });
  server.stdin.write('not json\n');
  server.stdin.end();

  let output = '';
  for await (const chunk of server.stdout) output += chunk;
  const replies = output
    .trim()
    .split('\n')
    .map((line) => JSON.parse(line));
  assert.deepEqual(
    replies.map((reply) => reply.id),
    [1, 2, 3, 4, null],
  );
  assert.equal(replies[0].result.protocolVersion, '2025-03-26');
  assert.equal(replies[1].result.tools.length, 4);
  assert.match(replies[2].result.content[0].text, /^# AgentGraph/);
  assert.equal(replies[3].result.isError, true);
  assert.equal(replies[4].error.code, -32700);
});
