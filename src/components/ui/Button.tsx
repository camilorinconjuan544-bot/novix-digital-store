import Link from "next/link";
import { clsx } from "clsx";
import type { ComponentProps, ReactNode } from "react";
import { Icon, type IconName } from "./Icon";

type Variant = "primary" | "secondary" | "ghost" | "dark" | "danger";
type Size = "sm" | "md" | "lg";

const base =
  "group relative inline-flex select-none items-center justify-center gap-2.5 font-semibold uppercase tracking-[0.14em] transition-all duration-300 disabled:pointer-events-none disabled:opacity-45 chamfer-sm";

const variants: Record<Variant, string> = {
  primary:
    "bg-electric text-white hover:bg-[#6d28d9] hover:shadow-[0_0_40px_-8px_rgba(124,58,237,0.55)] active:translate-y-px",
  secondary:
    "border border-bone/20 bg-transparent text-bone hover:border-electric/70 hover:text-electric hover:bg-electric/5",
  ghost: "text-bone/70 hover:text-bone hover:bg-bone/5",
  dark: "bg-surface-2 text-bone border border-line hover:border-neon/60 hover:text-bone",
  danger: "border border-red-500/40 text-red-300 hover:bg-red-500/10",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-[0.65rem]",
  md: "h-11 px-5 text-[0.7rem]",
  lg: "h-14 px-7 text-[0.78rem]",
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  icon?: IconName;
  iconPosition?: "left" | "right";
  children: ReactNode;
  className?: string;
  fullWidth?: boolean;
};

export function Button({
  variant = "primary",
  size = "md",
  icon,
  iconPosition = "right",
  children,
  className,
  fullWidth,
  type = "button",
  ...props
}: CommonProps & ComponentProps<"button">) {
  return (
    <button
      type={type}
      className={clsx(base, variants[variant], sizes[size], fullWidth && "w-full", className)}
      {...props}
    >
      {icon && iconPosition === "left" && <Icon name={icon} size={16} />}
      <span>{children}</span>
      {icon && iconPosition === "right" && (
        <Icon
          name={icon}
          size={16}
          className="transition-transform duration-300 group-hover:translate-x-0.5"
        />
      )}
    </button>
  );
}

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  icon,
  iconPosition = "right",
  children,
  className,
  fullWidth,
  external,
  ...props
}: CommonProps & { href: string; external?: boolean } & Omit<ComponentProps<"a">, "href">) {
  const classes = clsx(base, variants[variant], sizes[size], fullWidth && "w-full", className);
  const content = (
    <>
      {icon && iconPosition === "left" && <Icon name={icon} size={16} />}
      <span>{children}</span>
      {icon && iconPosition === "right" && (
        <Icon
          name={icon}
          size={16}
          className="transition-transform duration-300 group-hover:translate-x-0.5"
        />
      )}
    </>
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...props}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} {...props}>
      {content}
    </Link>
  );
}
