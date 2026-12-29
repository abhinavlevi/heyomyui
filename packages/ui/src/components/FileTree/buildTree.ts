export type FileTreeStatus = 'added' | 'modified' | 'deleted';

export interface FileTreeFile {
  /** Path with forward slashes, such as "src/app.ts". */
  path: string;
  status?: FileTreeStatus;
  additions?: number;
  deletions?: number;
}

export interface TreeNode {
  path: string;
  name: string;
  file?: FileTreeFile;
  children: TreeNode[];
}

/** Turns paths into folders. Folders that only hold one folder share its row. */
export function buildTree(files: FileTreeFile[]): TreeNode[] {
  const root: TreeNode = { path: '', name: '', children: [] };
  for (const file of files) {
    const names = file.path.split('/').filter(Boolean);
    let parent = root;
    names.forEach((name, index) => {
      const path = names.slice(0, index + 1).join('/');
      const isFile = index === names.length - 1;
      let node = parent.children.find((child) => child.name === name && !child.file === !isFile);
      if (!node) {
        node = { path, name, children: [], ...(isFile && { file }) };
        parent.children.push(node);
      }
      parent = node;
    });
  }

  const tidy = (node: TreeNode): TreeNode => {
    let current = node;
    while (!current.file && current.children.length === 1 && !current.children[0]!.file) {
      const only = current.children[0]!;
      current = { ...only, name: `${current.name}/${only.name}` };
    }
    return { ...current, children: sort(current.children.map(tidy)) };
  };
  const sort = (nodes: TreeNode[]) =>
    [...nodes].sort(
      (a, b) => Number(Boolean(a.file)) - Number(Boolean(b.file)) || a.name.localeCompare(b.name),
    );
  return sort(root.children.map(tidy));
}
