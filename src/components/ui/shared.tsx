import Link from "next/link";
import type { ReactNode } from "react";
export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={"wrap " + className}>{children}</div>;
}
export function Button({
  href,
  children,
  secondary = false,
}: {
  href: string;
  children: ReactNode;
  secondary?: boolean;
}) {
  return (
    <Link className={secondary ? "btn secondary" : "btn"} href={href}>
      {children}
    </Link>
  );
}
export function SectionHeading({
  label,
  title,
}: {
  label: string;
  title: string;
}) {
  return (
    <>
      <p className="eyebrow">{label}</p>
      <h2>{title}</h2>
    </>
  );
}
