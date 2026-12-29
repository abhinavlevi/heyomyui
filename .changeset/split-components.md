---
'@heyomyui/ui': minor
---

Each component is now its own file, so apps only ship what they import. Badge went from 65 kB to
0.9 kB, gzipped. The stylesheets are minified, and `toast('Saved')` accepts plain text.
