import Reveal from "./Reveal";

type SectionHeadingProps = {
  kicker: string;
  title: string;
  description?: string;
  tone?: "brand" | "green" | "red" | "light";
  align?: "center" | "start";
};

const toneStyles = {
  brand: {
    chip: "bg-brand-50 text-brand-700 ring-brand-100",
    title: "text-ink-900",
    desc: "text-slate-600",
  },
  green: {
    chip: "bg-fresh-50 text-fresh-600 ring-fresh-500/15",
    title: "text-ink-900",
    desc: "text-slate-600",
  },
  red: {
    chip: "bg-offer-50 text-offer-600 ring-offer-500/15",
    title: "text-ink-900",
    desc: "text-slate-600",
  },
  light: {
    chip: "bg-white/15 text-white ring-white/25",
    title: "text-white",
    desc: "text-white/75",
  },
} as const;

export default function SectionHeading({
  kicker,
  title,
  description,
  tone = "brand",
  align = "center",
}: SectionHeadingProps) {
  const styles = toneStyles[tone];
  const alignCls = align === "center" ? "items-center text-center" : "items-start text-start";

  return (
    <Reveal className={`flex flex-col gap-4 ${alignCls}`}>
      <span
        className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[13px] font-bold ring-1 ${styles.chip}`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
        {kicker}
      </span>
      <h2 className={`font-heading text-3xl font-extrabold leading-[1.25] md:text-[2.6rem] md:leading-[1.2] ${styles.title}`}>
        {title}
      </h2>
      {description && (
        <p className={`max-w-2xl text-base leading-8 md:text-lg ${styles.desc}`}>{description}</p>
      )}
    </Reveal>
  );
}
