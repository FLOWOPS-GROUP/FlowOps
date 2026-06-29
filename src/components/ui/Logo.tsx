import Image from "next/image";
import Link from "next/link";

/** Single source of truth — replace `public/brand/logo.jpeg` to rebrand site-wide. */
const LOGO_SRC = "/brand/logo.jpeg";

const LOGO_PATHS = {
  default: LOGO_SRC,
  dark: LOGO_SRC,
  light: LOGO_SRC,
} as const;

const SIZE_HEIGHT = {
  sm: 36,
  md: 48,
  lg: 56,
} as const;

/** Official wordmark aspect ratio (width / height). */
const LOGO_ASPECT = 2.8;

export type LogoSize = keyof typeof SIZE_HEIGHT;
export type LogoVariant = keyof typeof LOGO_PATHS;

export interface LogoProps {
  size?: LogoSize;
  variant?: LogoVariant;
  showText?: boolean;
  priority?: boolean;
  className?: string;
  href?: string;
  tagline?: string;
  textClassName?: string;
}

export function Logo({
  size = "md",
  variant = "default",
  showText = false,
  priority = false,
  className = "",
  href = "/",
  tagline,
  textClassName = "",
}: LogoProps) {
  const height = SIZE_HEIGHT[size];
  const src = LOGO_PATHS[variant];
  const width = Math.round(height * LOGO_ASPECT);

  const content = (
    <>
      <Image
        src={src}
        alt="FlowOps Systems Logo"
        width={width}
        height={height}
        priority={priority}
        className="w-auto shrink-0 object-contain"
        style={{ height, width: "auto", maxWidth: width }}
      />
      {showText && (
        <span className={"flex min-w-0 flex-col leading-tight " + textClassName}>
          <span className="truncate text-sm font-bold tracking-tight text-ink-900 sm:text-base">FlowOps Systems</span>
          {tagline && (
            <span className="truncate text-[10px] uppercase tracking-[0.14em] text-ink-500 sm:text-[11px]">{tagline}</span>
          )}
        </span>
      )}
    </>
  );

  const baseClass = "flex min-w-0 items-center gap-3 transition-opacity hover:opacity-90 " + className;

  if (href) {
    return (
      <Link href={href} className={baseClass} aria-label="FlowOps Systems — Home">
        {content}
      </Link>
    );
  }

  return <div className={baseClass}>{content}</div>;
}
