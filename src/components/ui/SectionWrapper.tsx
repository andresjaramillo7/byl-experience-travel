import type { HTMLAttributes } from "react";

type SectionWrapperProps = HTMLAttributes<HTMLElement> & {
  id?: string;
};

export function SectionWrapper({
  id,
  className = "",
  children,
  ...rest
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={`py-16 ${className}`.trim()}
      {...rest}
    >
      {children}
    </section>
  );
}
