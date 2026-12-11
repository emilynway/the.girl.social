import Link from "next/link";
import type { HTMLAttributes, ReactNode } from "react";

type Interaction = Pick<
  HTMLAttributes<HTMLElement>,
  "onMouseEnter" | "onMouseLeave" | "onFocus" | "onBlur"
>;

/**
 * A link when the event has a page, otherwise a plain block with the same look.
 * External links (Luma, iHobby, ...) open in a new tab so the events page stays open.
 */
export default function MaybeLink({
  href,
  className,
  title,
  children,
  ...interaction
}: {
  href?: string;
  className: string;
  title?: string;
  children: ReactNode;
} & Interaction) {
  if (!href) {
    return (
      <div className={className} title={title} {...interaction}>
        {children}
      </div>
    );
  }
  if (/^https?:\/\//.test(href)) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        title={title}
        {...interaction}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className} title={title} {...interaction}>
      {children}
    </Link>
  );
}

/** Underlined "Sign up" cue shown on upcoming events that have a link. */
export function SignUpCue({
  className = "",
  label = "Sign up",
}: {
  className?: string;
  label?: string;
}) {
  return (
    <span
      className={`font-medium underline decoration-1 underline-offset-4 ${className}`}
    >
      {label}
    </span>
  );
}

/** Shown on upcoming walks with no sign-up link: they are drop-in. */
export function JustShowUpCue({ className = "" }: { className?: string }) {
  return <span className={`font-medium ${className}`}>No sign-up, just show up</span>;
}
