"use client";

import Image from "next/image";
import Link from "next/link";

interface LogoProps {
  size?: "sm" | "md" | "lg" | "xl";
  variant?: "horizontal" | "brand" | "full" | "stacked" | "icon";
  href?: string;
  className?: string;
  showText?: boolean;
}

export default function Logo({
  size = "md",
  variant = "horizontal",
  href = "/",
  className = "",
}: LogoProps) {
  // Height classes by size for fluid responsive fit
  const sizeClasses = {
    sm: "h-7 sm:h-8",
    md: "h-9 sm:h-10 md:h-11",
    lg: "h-11 sm:h-12 md:h-14",
    xl: "h-14 sm:h-16 md:h-20",
  }[size];

  // Asset paths based on variant
  const isStacked = variant === "stacked";
  const isIconOnly = variant === "icon";

  const lightSrc = isIconOnly
    ? "/logo-emblem.png"
    : isStacked
    ? "/logo-stacked-light.png"
    : "/logo-horizontal-light.png";

  const darkSrc = isIconOnly
    ? "/logo-emblem.png"
    : isStacked
    ? "/logo-stacked-dark.png"
    : "/logo-horizontal-dark.png";

  // Intrinsic sizes of the source files (keeps aspect ratio; CSS sets the rendered height)
  const [width, height] = isIconOnly ? [731, 739] : isStacked ? [636, 570] : [1243, 320];

  const content = (
    <div
      className={`inline-flex items-center select-none transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98] ${sizeClasses} ${className}`}
    >
      {/* Light Mode Asset */}
      <Image
        src={lightSrc}
        alt="CareerSync"
        width={width}
        height={height}
        sizes="240px"
        priority
        className="dark:hidden h-full w-auto max-w-full object-contain block drop-shadow-sm"
      />
      {/* Dark Mode Asset */}
      <Image
        src={darkSrc}
        alt="CareerSync"
        width={width}
        height={height}
        sizes="240px"
        priority
        className="hidden dark:block h-full w-auto max-w-full object-contain drop-shadow-[0_2px_12px_rgba(56,189,248,0.25)]"
      />
    </div>
  );

  if (href) {
    return (
      <Link href={href} aria-label="CareerSync home" className="flex items-center">
        {content}
      </Link>
    );
  }

  return content;
}
