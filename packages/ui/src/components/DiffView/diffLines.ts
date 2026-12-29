export interface DiffLine {
  type: 'context' | 'add' | 'remove';
  content: string;
  oldNumber?: number;
  newNumber?: number;
}

/** Above this many cells the comparison table costs more than the detail is worth. */
const MAX_CELLS = 4_000_000;

function splitLines(text: string): string[] {
  if (text === '') return [];
  const lines = text.replace(/\r\n/g, '\n').split('\n');
  // A trailing newline ends the last line; it does not start another one.
  if (lines[lines.length - 1] === '') lines.pop();
  return lines;
}

/** Line diff based on the longest common subsequence. */
export function diffLines(before: string, after: string): DiffLine[] {
  const a = splitLines(before);
  const b = splitLines(after);

  let start = 0;
  while (start < a.length && start < b.length && a[start] === b[start]) start++;
  let endA = a.length;
  let endB = b.length;
  while (endA > start && endB > start && a[endA - 1] === b[endB - 1]) {
    endA--;
    endB--;
  }

  const result: DiffLine[] = [];
  const context = (i: number, j: number) =>
    result.push({ type: 'context', content: a[i]!, oldNumber: i + 1, newNumber: j + 1 });
  const remove = (i: number) => result.push({ type: 'remove', content: a[i]!, oldNumber: i + 1 });
  const add = (j: number) => result.push({ type: 'add', content: b[j]!, newNumber: j + 1 });

  for (let i = 0; i < start; i++) context(i, i);

  const rows = endA - start;
  const cols = endB - start;
  let i = 0;
  let j = 0;

  if (rows * cols <= MAX_CELLS) {
    const width = cols + 1;
    const table = new Uint32Array((rows + 1) * width);
    for (let r = rows - 1; r >= 0; r--) {
      for (let c = cols - 1; c >= 0; c--) {
        table[r * width + c] =
          a[start + r] === b[start + c]
            ? table[(r + 1) * width + c + 1]! + 1
            : Math.max(table[(r + 1) * width + c]!, table[r * width + c + 1]!);
      }
    }
    while (i < rows && j < cols) {
      if (a[start + i] === b[start + j]) {
        context(start + i++, start + j++);
      } else if (table[(i + 1) * width + j]! >= table[i * width + j + 1]!) {
        remove(start + i++);
      } else {
        add(start + j++);
      }
    }
  }
  while (i < rows) remove(start + i++);
  while (j < cols) add(start + j++);

  for (let k = 0; endA + k < a.length; k++) context(endA + k, endB + k);

  return result;
}
