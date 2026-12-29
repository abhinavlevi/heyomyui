# @heyomyui/themes

Light and dark themes for [heyomyui](https://github.com/abhinavlevi/heyomyui), with a `ThemeProvider` that works with server rendering.

```bash
npm install @heyomyui/ui @heyomyui/themes
```

pnpm, yarn and bun work too. Or run `npx heyomyui init`, which also sets up your coding agent.

```tsx
import '@heyomyui/themes/css';
import { ThemeProvider, useTheme } from '@heyomyui/themes';
```

Wrap your app in `<ThemeProvider defaultTheme="system">`. Read and change the theme with `useTheme()`.

## License

MIT
