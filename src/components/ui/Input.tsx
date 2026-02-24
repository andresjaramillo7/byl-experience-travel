import { forwardRef } from "react";
import type { InputHTMLAttributes } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
};

const inputClasses =
  "w-full rounded-md border border-border bg-background px-4 py-2 text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-foreground focus:ring-offset-2 focus:ring-offset-background";

export const Input = forwardRef<HTMLInputElement, InputProps>(
  function Input({ id, label, className = "", ...rest }, ref) {
    const inputId = id ?? rest.name;
    return (
      <div className="flex flex-col gap-1">
        {label && inputId ? (
          <label htmlFor={inputId} className="text-sm font-medium text-foreground">
            {label}
          </label>
        ) : null}
        <input
          ref={ref}
          id={inputId}
          className={`${inputClasses} ${className}`.trim()}
          {...rest}
        />
      </div>
    );
  }
);
