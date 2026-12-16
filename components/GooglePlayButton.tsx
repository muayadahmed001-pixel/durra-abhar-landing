import { siteConfig } from "@/lib/site.config";

function PlayMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M8 5.14v13.72c0 .8.87 1.29 1.54.88l10.9-6.86c.64-.4.64-1.36 0-1.76L9.54 4.26C8.87 3.85 8 4.34 8 5.14z" />
    </svg>
  );
}

type GooglePlayButtonProps = {
  theme?: "dark" | "light";
  size?: "md" | "lg";
  label?: string;
  className?: string;
};

export default function GooglePlayButton({
  theme = "dark",
  size = "md",
  label = "حمّل التطبيق الآن",
  className = "",
}: GooglePlayButtonProps) {
  const themeCls =
    theme === "dark"
      ? "bg-[#0F1114] text-white shadow-[0_12px_32px_rgb(15_17_20/0.4)] hover:bg-[#1E2126]"
      : "bg-white text-ink-900 shadow-[0_12px_32px_rgb(2_20_40/0.35)] hover:bg-slate-50";

  const sizeCls =
    size === "lg"
      ? "px-6 py-4 gap-4 rounded-2xl"
      : "px-5 py-3 gap-3 rounded-xl";

  const markCls = size === "lg" ? "h-9 w-9" : "h-7 w-7";
  const subCls = size === "lg" ? "text-sm" : "text-[11px]";
  const mainCls = size === "lg" ? "text-2xl font-bold" : "text-lg font-bold";

  return (
    <a
      href={siteConfig.playStoreUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} — تطبيق درة أبحر على Google Play`}
      className={`group inline-flex items-center transition-all duration-300 hover:-translate-y-1 ${themeCls} ${sizeCls} ${className}`}
    >
      <span
        className={`flex items-center justify-center rounded-lg ${
          theme === "dark" ? "bg-white/12 text-white" : "bg-brand-600 text-white"
        } ${size === "lg" ? "h-12 w-12" : "h-10 w-10"}`}
      >
        <PlayMark className={markCls} />
      </span>
      <span className="flex flex-col items-start leading-tight">
        <span className={`font-medium opacity-70 ${subCls}`}>{label}</span>
        <span className={`font-heading ${mainCls} tracking-wide`} dir="ltr">
          Google Play
        </span>
      </span>
    </a>
  );
}
