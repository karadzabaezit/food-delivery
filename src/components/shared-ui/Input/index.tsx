import * as React from "react";

import { cn } from "@/shared/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(({ className, type, ...props }, ref) => {
  return (
    <input
      type={type}
      className={cn(
        "bg-white ring-offset-white file:bg-transparent flex h-10 w-full rounded-md border border-gray-1 px-3 py-2 text-sm file:border-0 file:text-sm file:font-medium placeholder:text-text-3 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-text-3  disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      ref={ref}
      {...props}
    />
  );
});
Input.displayName = "Input";

export default Input;
