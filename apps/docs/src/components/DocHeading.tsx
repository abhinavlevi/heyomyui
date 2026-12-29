/** A section heading people can link to. */
export function DocHeading({ children, id }: { children: string; id?: string }) {
  const anchor =
    id ??
    children
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
  return (
    <h2 id={anchor} className="hy-doc-heading">
      <a href={`#${anchor}`}>{children}</a>
    </h2>
  );
}
