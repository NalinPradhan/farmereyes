export function Spinner({ className }: { className?: string }) {
  return (
    <div
      className={[
        "h-4 w-4 animate-spin rounded-full border-2 border-zinc-300 border-t-zinc-900 dark:border-zinc-700 dark:border-t-zinc-50",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      aria-label="Loading"
    />
  );
}
