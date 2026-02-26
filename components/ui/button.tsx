import * as React from "react";

const styles = {
  base: "inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition focus:outline-none focus:ring-2 focus:ring-zinc-400/60 disabled:opacity-50 disabled:pointer-events-none",
  primary: "bg-zinc-900 text-white hover:bg-zinc-800",
  secondary: "bg-white text-zinc-900 ring-1 ring-zinc-200 hover:bg-zinc-50",
  ghost: "bg-transparent text-zinc-900 hover:bg-zinc-100",
};

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: keyof typeof styles;
};

export function Button({
  className,
  variant = "primary",
  ...props
}: ButtonProps) {
  const variantClass = styles[variant] ?? styles.primary;
  return (
    <button
      className={[styles.base, variantClass, className]
        .filter(Boolean)
        .join(" ")}
      {...props}
    />
  );
}
