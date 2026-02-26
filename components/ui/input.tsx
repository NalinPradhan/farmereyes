import * as React from "react";

export type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

export function Input({ className, ...props }: InputProps) {
  return (
    <input
      className={[
        "h-11 w-full rounded-xl bg-white px-3 text-sm text-zinc-900 ring-1 ring-zinc-200",
        "placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-400/60",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    />
  );
}
