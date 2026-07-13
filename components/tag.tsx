/** Small mono-font pill used for stack items and technical labels. */
export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block rounded border border-edge bg-surface px-2 py-0.5 font-mono text-xs text-muted">
      {children}
    </span>
  );
}
