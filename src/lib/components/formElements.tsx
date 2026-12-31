import { useEffect, useState, type ButtonHTMLAttributes, type HTMLAttributes, type InputHTMLAttributes, type LabelHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from "react";

const labelBaseClass = "text-sm font-bold text-[#14213d] dark:text-[#f5f5f5]";
const controlBaseClass = "mt-2 block w-full rounded-xl border border-[#cbd5e1] bg-white px-3 py-2.5 text-sm font-medium text-[#14213d] outline-none focus:border-[#d96800] focus:ring-2 focus:ring-[#d96800]/20 dark:border-[#454545] dark:bg-[#111] dark:text-[#f5f5f5]";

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
  return <input {...props} type="checkbox" className={`h-4 w-4 accent-[#d96800] ${className}`.trim()} />;
}

export function FormSection({ className = "", ...props }: HTMLAttributes<HTMLElement>) {
  return <section {...props} className={`rounded-2xl border border-[#d8deeb] bg-white/85 p-5 sm:p-7 dark:border-[#353535] dark:bg-[#1a1a1a]/85 ${className}`.trim()} />;
}

export function FormButton({ variant = "secondary", className = "", ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "secondary" }) {
  const variantClass = variant === "primary"
    ? "rounded-xl bg-[#d96800] px-5 py-3 text-sm font-extrabold text-white transition hover:bg-[#b45309] disabled:cursor-wait disabled:opacity-60 dark:bg-[#ff9d2f] dark:text-[#17120d] dark:hover:bg-[#ffb45e]"
    : "rounded-xl border border-[#cbd5e1] px-4 py-2.5 text-sm font-extrabold text-[#14213d] transition hover:bg-[#eef2ff] disabled:opacity-50 dark:border-[#454545] dark:text-[#f5f5f5] dark:hover:bg-[#242424]";
  return <button {...props} className={`${variantClass} ${className}`.trim()} />;
}

export function FormMessage({ kind, children, className = "" }: { kind: "error" | "notice"; children: ReactNode; className?: string }) {
  const isError = kind === "error";
  const [isVisible, setIsVisible] = useState(true);
  const [isRendered, setIsRendered] = useState(true);

  useEffect(() => {
    if (isError) {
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
  }, [isError, children]);

  if (!isError && !isRendered) return null;

  return (
    <p
      role={isError ? "alert" : "status"}
      aria-hidden={!isError && !isVisible}
      className={`${isError ? "rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300" : `rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-900 transition-opacity duration-1000 ease-in-out dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300 ${isVisible ? "opacity-100" : "opacity-0"}`} ${className}`.trim()}
    >
      {children}
    </p>
  );
}
