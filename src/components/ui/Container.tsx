import type { HTMLAttributes } from "react";

type ContainerProps = HTMLAttributes<HTMLDivElement>;

export function Container({ className = "", children, ...rest }: ContainerProps) {
  return (
    <div
      className={`mx-auto max-w-6xl px-6 ${className}`.trim()}
      {...rest}
    >
      {children}
    </div>
  );
}
