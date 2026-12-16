import type { ReactNode } from "react";

export default function PhoneMockup({
  children,
  className = "w-[290px]",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`relative mx-auto max-w-full ${className}`}>
      <div
        aria-hidden="true"
        className="absolute -inset-4 rounded-[1.8rem] bg-brand-600/15 blur-2xl"
      />
      <div className="relative rounded-[1.5rem] border-[9px] border-ink-900 bg-ink-900 shadow-[0_28px_60px_-18px_rgb(10_42_74/0.55)]">
        <div className="overflow-hidden rounded-[0.9rem] bg-white">{children}</div>
      </div>
    </div>
  );
}
