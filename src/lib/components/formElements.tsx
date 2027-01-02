import { useEffect, useState, type ButtonHTMLAttributes, type HTMLAttributes, type InputHTMLAttributes, type LabelHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from "react";

const labelBaseClass = "text-sm font-bold text-ink dark:text-ink";
const controlBaseClass = "mt-2 block w-full rounded-xl border border-control-line bg-surface px-3 py-2.5 text-sm font-medium text-ink outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 dark:border-control-line dark:bg-surface-inset dark:text-ink";

export function FormLabel({ className = "", ...props }: LabelHTMLAttributes<HTMLLabelElement>) {
  return <label {...props} className={`${labelBaseClass} ${className}`.trim()} />;
}

export function FormInput({ className = "", ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={`${controlBaseClass} ${className}`.trim()} />;
}

export function FormTextarea({ className = "", ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...props} className={`${controlBaseClass} ${className}`.trim()} />;
}

export function FormSelect({ className = "", ...props }: SelectHTMLAttributes<HTMLSelectElement>) {
  return <select {...props} className={`${controlBaseClass} ${className}`.trim()} />;
}

export function FormCheckbox({ className = "", ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} type="checkbox" className={`h-4 w-4 accent-brand ${className}`.trim()} />;
}

export function FormSection({ className = "", ...props }: HTMLAttributes<HTMLElement>) {
  return <section {...props} className={`rounded-2xl border border-line bg-surface/85 p-5 sm:p-7 dark:border-line dark:bg-surface/85 ${className}`.trim()} />;
}

export function FormButton({ variant = "secondary", className = "", ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "secondary" }) {
  const variantClass = variant === "primary"
    ? "cursor-pointer rounded-xl bg-brand px-5 py-3 text-sm font-extrabold text-inverse transition hover:bg-brand-hover disabled:cursor-wait disabled:opacity-60 dark:bg-brand dark:text-brand-foreground dark:hover:bg-brand-hover"
    : "cursor-pointer rounded-xl border border-control-line px-4 py-2.5 text-sm font-extrabold text-ink transition hover:bg-surface-hover disabled:cursor-not-allowed disabled:opacity-50 dark:border-control-line dark:text-ink dark:hover:bg-surface-hover";
  return <button {...props} className={`${variantClass} ${className}`.trim()} />;
}

export function FormMessage({ kind, children, className = "", persistent = false }: { kind: "error" | "notice"; children: ReactNode; className?: string; persistent?: boolean }) {
  const isError = kind === "error";
  const [isVisible, setIsVisible] = useState(true);
  const [isRendered, setIsRendered] = useState(true);

  useEffect(() => {
    if (isError || persistent) {
      setIsVisible(true);
      setIsRendered(true);
      return;
    }

    setIsVisible(true);
    setIsRendered(true);
    const fadeTimeoutId = window.setTimeout(() => setIsVisible(false), 2000);
    const removeTimeoutId = window.setTimeout(() => setIsRendered(false), 3000);
    return () => {
      window.clearTimeout(fadeTimeoutId);
      window.clearTimeout(removeTimeoutId);
    };
  }, [isError, persistent, children]);

  if (!isError && !isRendered) return null;

  return (
    <p
      role={isError ? "alert" : "status"}
      aria-hidden={!isError && !isVisible}
      className={`${isError ? "rounded-xl border border-danger-line bg-danger-surface px-4 py-3 text-sm font-semibold text-danger dark:border-danger-line dark:bg-danger-surface/40 dark:text-danger" : `rounded-xl border border-success-line bg-success-surface px-4 py-3 text-sm font-semibold text-success ${persistent ? "" : `transition-opacity duration-1000 ease-in-out ${isVisible ? "opacity-100" : "opacity-0"}`} dark:border-success-line dark:bg-success-surface/40 dark:text-success`} ${className}`.trim()}
    >
      {children}
    </p>
  );
}
