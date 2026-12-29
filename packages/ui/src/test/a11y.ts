import axe from 'axe-core';

export async function expectNoA11yViolations(container: HTMLElement): Promise<void> {
  const results = await axe.run(container, {
    rules: {
      region: { enabled: false },
      'color-contrast': { enabled: false },
    },
  });
  if (results.violations.length > 0) {
    const formatted = results.violations
      .map((v) => `${v.id}: ${v.help} (${v.nodes.map((n) => n.html).join(', ')})`)
      .join('\n');
    throw new Error(`Accessibility violations detected:\n${formatted}`);
  }
}
