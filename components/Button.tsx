import Link from "next/link";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  ariaLabel?: string;
};

const variantClasses = {
  primary:
    "bg-primary text-white shadow-[0_18px_40px_rgba(40,90,72,0.22)] hover:-translate-y-0.5 hover:bg-[#1f4839]",
  secondary:
    "border border-primary/20 bg-white/80 text-primary hover:-translate-y-0.5 hover:bg-white dark:bg-white/5 dark:text-white dark:hover:bg-white/10",
  ghost:
    "border border-white/10 bg-transparent text-[var(--foreground)] hover:-translate-y-0.5 hover:bg-white/10",
};

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
  ariaLabel,
}: ButtonProps) {
  return (
    <Link
      href={href}
      aria-label={ariaLabel}
      className={`inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-bold uppercase tracking-[0.18em] transition duration-300 ${variantClasses[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
