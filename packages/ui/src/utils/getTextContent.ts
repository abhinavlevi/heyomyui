import { isValidElement, type ReactNode } from 'react';

/** Visible text of a React node, for matching typed input against rich content. */
export function getTextContent(node: ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(getTextContent).filter(Boolean).join(' ');
  if (isValidElement<{ children?: ReactNode }>(node)) return getTextContent(node.props.children);
  return '';
}
