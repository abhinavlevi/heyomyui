export type ThemeMode = 'light' | 'dark' | 'system';
export type ResolvedTheme = 'light' | 'dark';

export interface ThemeScriptOptions {
  storageKey?: string;
  defaultTheme?: ThemeMode;
  attribute?: 'data-theme' | 'class';
}

export function getThemeScript({
  storageKey = 'heyomyui-theme',
  defaultTheme = 'system',
  attribute = 'data-theme',
}: ThemeScriptOptions = {}): string {
  const safeKey = JSON.stringify(storageKey);
  const safeDefault = JSON.stringify(defaultTheme);
  const safeAttr = JSON.stringify(attribute);

  return `(function(){try{var k=${safeKey},d=${safeDefault},a=${safeAttr},s=localStorage.getItem(k),m=s==='light'||s==='dark'||s==='system'?s:d,r=m==='system'?(window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'):m,e=document.documentElement;if(a==='class'){e.classList.remove('light','dark');e.classList.add(r);}else{e.setAttribute('data-theme',r);}e.style.colorScheme=r;}catch(_){}})();`;
}
