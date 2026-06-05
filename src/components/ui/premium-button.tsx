"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type PremiumButtonProps = {
  children: ReactNode;
  className?: string;
} & Omit<ComponentProps<typeof motion.button>, "children">;

/** Gradient primary — use inside forms or with onClick */
export function PremiumButton({ children, className = "", ...props }: PremiumButtonProps) {
  const reduce = useReducedMotion();
  return (
    <motion.button
      type="button"
      className={`btn-premium-primary ${className}`}
      whileTap={reduce ? undefined : { scale: 0.98 }}
      {...props}
    >
      {children}
    </motion.button>
  );
}

type PremiumLinkProps = {
  href: string;
  variant: "primary" | "ghost" | "outline-dark" | "whatsapp";
  children: ReactNode;
  className?: string;
  external?: boolean;
  onClick?: () => void;
};

const linkBase =
  "font-sans relative overflow-hidden font-semibold transition-[box-shadow,transform,letter-spacing,color] duration-200 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e9d5ff]/75 active:scale-[0.98] hover:tracking-[0.03em]";

export function PremiumLink({ href, variant, children, className = "", external, onClick }: PremiumLinkProps) {
  const variants = {
    primary: `btn-premium-primary ${linkBase}`,
    ghost: `btn-premium-ghost ${linkBase}`,
    "outline-dark": `btn-premium-outline-dark ${linkBase}`,
    whatsapp:
      "inline-flex items-center justify-center rounded-full bg-[#25D366] px-8 py-3.5 text-base font-semibold text-white shadow-[0_10px_28px_-8px_rgba(37,211,102,0.35)] transition-[box-shadow,transform] duration-200 ease-out hover:shadow-[0_14px_36px_-8px_rgba(37,211,102,0.42)] hover:-translate-y-px " +
      linkBase,
  };

  const cls = `${variants[variant]} ${className}`;

  if (external) {
    return (
      <a href={href} className={cls} rel="noopener noreferrer" target="_blank" onClick={onClick}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={cls} onClick={onClick}>
      {children}
    </Link>
  );
}
