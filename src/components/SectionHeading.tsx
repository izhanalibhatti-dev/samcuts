import type { ReactNode } from "react";

export function SectionHeading({
  title,
  align = "left",
  children,
}: {
  /** Kept so existing callers still compile; no longer shown. */
  eyebrow?: string;
  title: ReactNode;
  align?: "left" | "center";
  children?: ReactNode;
}) {
  const centered = align === "center";
  return (
    <div data-reveal className={centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <h2 className="text-balance font-display text-4xl leading-[1] md:text-5xl lg:text-6xl">
        {title}
      </h2>
      {children && (
        <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground md:text-base">
          {children}
        </p>
      )}
    </div>
  );
}
