# heyomyui

Sets up [heyomyui](https://github.com/abhinavlevi/heyomyui) in a React app, and lets coding agents look up its components.

```bash
npx heyomyui init              # install, and set up coding agents
npx heyomyui list confirm      # find a component by purpose
npx heyomyui docs ToolCall     # print its props and examples
```

`init` uses your package manager. It adds notes to `AGENTS.md` (and `CLAUDE.md` if you have one) and a
server to `.mcp.json`. Use `--dry-run` to look first.

## MCP server

```bash
claude mcp add heyomyui -- npx -y heyomyui mcp
```

It runs locally, reads docs that ship in this package, and makes no network requests. Tools:
`search_components`, `get_component`, `get_setup` and `get_guides`.

## License

MIT
