"use client";
import React, { useRef } from "react";
import * as ProgressPrimitive from "@radix-ui/react-progress";

// Inline SVG loader icon
const Loader2 = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M21 12a9 9 0 1 1-6.219-8.56" />
  </svg>
);
// Inline SVG check icon
const CheckCircle = (props) => (
  <svg
    xmlns="http://www.w3.org/2400/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M22 11.08V12a10 10 0 1 1-5.93-8.62" />
    <path d="M9 11l3 3L22 4" />
  </svg>
);
// Inline SVG clock icon
const Clock = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);
// Inline SVG close icon
const X = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M18 6L6 18M6 6L18 18" />
  </svg>
);

function cn(...classNames) {
  return classNames.filter(Boolean).join(" ");
}

const Progress = React.forwardRef(({ className, value, barClassName, ...props }, ref) => (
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
));
Progress.displayName = ProgressPrimitive.Root.displayName;

const Dialog = ({ open, onOpenChange, children }) => {
  if (!open) return null;
  return (
    <div
      className={cn(
        "fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
      )}
      onClick={() => onOpenChange(false)}
      role="dialog"
      aria-modal="true"
    >
      <div onClick={(e) => e.stopPropagation()}>{children}</div>
    </div>
  );
};

const DialogContent = React.forwardRef(({ className, children, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "relative z-50 max-w-2xl w-full bg-brandCinnamon-950/80 border border-brandCinnamon-800 rounded-3xl shadow-xl backdrop-blur-lg text-brandCinnamon-100 p-8",
      className
    )}
    {...props}
  >
    {children}
  </div>
));
DialogContent.displayName = "DialogContent";

const DialogTitle = React.forwardRef(({ className, children, ...props }, ref) => (
  <h2
    ref={ref}
    className={cn("text-2xl font-extrabold mb-2 tracking-tight text-brandCinnamon-200", className)}
    {...props}
  >
    {children}
  </h2>
));
DialogTitle.displayName = "DialogTitle";

const DialogDescription = React.forwardRef(({ className, children, ...props }, ref) => (
  <p
    ref={ref}
    className={cn("text-center text-brandCinnamon-300 mb-8", className)}
    {...props}
  >
    {children}
  </p>
));
DialogDescription.displayName = "DialogDescription";

const ProcessingModal = ({ isOpen, onClose, onComplete = () => {} }) => {
  const [progress, setProgress] = React.useState(0);
  const progressIntervalRef = useRef(null);

  React.useEffect(() => {
    // Clear any existing interval on mount and state change
    clearInterval(progressIntervalRef.current);

    if (!isOpen) {
      setProgress(0); // Reset progress when modal is closed
      return;
    }

    // Start a new interval to update progress
    progressIntervalRef.current = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressIntervalRef.current);
          setTimeout(() => {
            onComplete();
            // Redirect to dashboard after a delay
            window.location.href = '/dashboard';
          }, 1200);
          return 100;
        }
        return prev + 1;
      });
    }, 65);

    // Cleanup function to clear the interval when the component unmounts or isOpen changes
    return () => {
      clearInterval(progressIntervalRef.current);
    };
  }, [isOpen, onComplete]); // Keep onComplete in dependencies to avoid stale closures, though the main bug was the effect re-running for other reasons.

  const steps = [
    { id: 1, title: "File Validation & Quality Assessment", description: "Analyzing sequence quality and format validation" },
    { id: 2, title: "Deep Learning Feature Extraction", description: "Extracting molecular signatures using neural networks" },
    { id: 3, title: "Unsupervised Clustering Analysis", description: "Grouping sequences by evolutionary relationships" },
    { id: 4, title: "Taxonomic Classification", description: "AI-driven species identification without traditional databases" },
    { id: 5, title: "Biodiversity Assessment & Abundance Estimation", description: "Calculating abundance estimates and ecological metrics" },
  ];

  const stepSize = 100 / steps.length;
  const currentStepIndex = Math.min(steps.length - 1, Math.floor(progress / stepSize));
  const allComplete = progress >= 100;

  const stepProgress = Math.min(
    100,
    ((progress - currentStepIndex * stepSize) / stepSize) * 100
  );

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent>
        <button
          onClick={onClose}
          className="absolute top-4 right-4 rounded p-1 hover:bg-brandCinnamon-800"
          aria-label="Close"
        >
          <X className="w-6 h-6 text-brandCinnamon-300" />
        </button>
        <DialogTitle>eDNA Pipeline in Action</DialogTitle>
        <DialogDescription>Processing your upload with AI for biodiversity insights</DialogDescription>

        <div className="space-y-4">
          {steps.map((step, idx) => {
            const isActive = idx === currentStepIndex && !allComplete;
            const isComplete = idx < currentStepIndex || allComplete;

            return (
              <div
                key={step.id}
                className={cn(
                  "flex items-center space-x-4 p-4 rounded-lg transition-colors",
                  isComplete
                    ? "bg-gradient-to-r from-brandCinnamon-700/70 to-brandCinnamon-900/60"
                    : isActive
                    ? "bg-gradient-to-r from-brandCinnamon-500/60 to-brandCinnamon-800/50 ring-1 ring-brandCinnamon-300"
                    : "bg-brandCinnamon-900/30"
                )}
              >
                <div
                  className="flex items-center justify-center h-10 w-10 rounded-full shadow"
                  style={{
                    background: isComplete
                      ? "linear-gradient(135deg, #ddb164 80%, #7d5022 100%)"
                      : isActive
                      ? "linear-gradient(135deg, #d3914c 60%, #523111 100%)"
                      : "rgba(44,19,8,0.22)",
                  }}
                >
                  {isComplete ? (
                    <CheckCircle className="h-6 w-6 text-green-400" />
                  ) : isActive ? (
                    <Loader2 className="h-6 w-6 animate-spin text-brandCinnamon-200" />
                  ) : (
                    <span className="font-bold text-lg text-brandCinnamon-300">{step.id}</span>
                  )}
                </div>
                <div className="flex-1">
                  <h4 className={cn("font-semibold text-brandCinnamon-100 mb-0.5", !isComplete && !isActive ? "opacity-50" : "")}>
                    {step.title}
                  </h4>
                  <p className="text-xs text-brandCinnamon-400">{step.description}</p>
                  {isActive && (
                    <Progress
                      key={currentStepIndex} // Add key to force re-render and re-animate progress bar
                      value={stepProgress}
                      className="h-2 mt-2"
                      barClassName="bg-gradient-to-r from-brandCinnamon-400 to-brandCinnamon-600"
                    />
                  )}
                </div>
                <div className="text-xs font-medium min-w-[70px] text-right">
                  {isComplete ? (
                    <span className="text-green-400">Complete</span>
                  ) : isActive ? (
                    <span className="text-brandCinnamon-200 animate-pulse">Processing…</span>
                  ) : (
                    <span className="text-brandCinnamon-500/70">Pending</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-6 flex items-center justify-between text-sm text-brandCinnamon-300">
          <Clock className="inline-block mr-1 h-4 w-4" />
          <span className="text-brandCinnamon-200 font-medium">~2.3 minutes</span> estimated remaining
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ProcessingModal;
