export interface AnsiPart {
  text: string;
  color?: string;
  bold?: boolean;
  dim?: boolean;
}

const COLORS = ['black', 'red', 'green', 'yellow', 'blue', 'magenta', 'cyan', 'white'];

// Matches color codes, which are kept, and other control sequences, which are dropped.
// eslint-disable-next-line no-control-regex
const SEQUENCE = /\u001b\[([0-9;?]*)([A-Za-z])|\u001b\][^\u0007]*\u0007/g;

/** Splits command output into styled parts. Understands the 16 basic colors, bold and dim. */
export function parseAnsi(input: string): AnsiPart[] {
  const parts: AnsiPart[] = [];
  let style: Omit<AnsiPart, 'text'> = {};
  let position = 0;
  const push = (text: string) => {
    if (text) parts.push({ text, ...style });
  };

  for (const match of input.matchAll(SEQUENCE)) {
    push(input.slice(position, match.index));
    position = match.index + match[0].length;
    if (match[2] !== 'm') continue;
    const codes = (match[1] || '0').split(';').map(Number);
    for (let index = 0; index < codes.length; index++) {
      const code = codes[index]!;
      if (code === 0) style = {};
      else if (code === 1) style = { ...style, bold: true };
      else if (code === 2) style = { ...style, dim: true };
      else if (code === 22) style = { ...style, bold: undefined, dim: undefined };
      else if (code === 39) style = { ...style, color: undefined };
      else if (code >= 30 && code <= 37) style = { ...style, color: COLORS[code - 30] };
      else if (code >= 90 && code <= 97) style = { ...style, color: COLORS[code - 90] };
      // Extended colors carry extra numbers that must not be read as codes of their own.
      else if (code === 38 || code === 48) index += codes[index + 1] === 5 ? 2 : 4;
    }
  }
  push(input.slice(position));
  return parts;
}
