"use client";
import * as React from "react";
import * as ProgressPrimitive from "@radix-ui/react-progress";
import { cn } from '../layout/utils'; 

const Progress = React.forwardRef(
  (
    { className, value, barClassName, ...props },
    ref
  ) => (
    <ProgressPrimitive.Root
      ref={ref}
      className={cn(
        "relative h-4 w-full overflow-hidden rounded-full bg-brandCinnamon-800/60",
        className
      )}
      {...props}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={value}
    >
      <ProgressPrimitive.Indicator
        className={cn(
          "h-full bg-gradient-to-r from-brandCinnamon-400 to-brandCinnamon-700 transition-all duration-500 ease-in-out",
          barClassName
        )}
        style={{ transform: `translateX(-${100 - (value || 0)}%)` }}
      />
    </ProgressPrimitive.Root>
  )
);

Progress.displayName = ProgressPrimitive.Root.displayName;
export { Progress };
export default Progress;
