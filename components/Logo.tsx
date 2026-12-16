import Image from "next/image";

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <a href="#top" className="flex items-center gap-2.5" aria-label="درة أبحر — الرئيسية">
      <span className="relative inline-flex h-11 w-11 shrink-0 items-center justify-center">
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-[14px] bg-gradient-to-br from-brand-400/30 to-brand-700/30 blur-[6px]"
        />
        <Image
          src="/images/app-icon.webp"
          alt="شعار درة أبحر"
          width={88}
          height={88}
          sizes="44px"
          className="relative h-11 w-11 rounded-[14px] object-cover shadow-[0_4px_14px_rgb(23_105_181/0.28)] ring-1 ring-black/5"
        />
      </span>
      <span className="flex flex-col leading-tight">
        <span className={`font-heading text-xl font-extrabold ${light ? "text-white" : "text-ink-900"}`}>
          درة أبحر
        </span>
        <span className={`text-[11px] font-medium ${light ? "text-white/60" : "text-slate-500"}`}>
          سوبرماركت ومخبز — أبحر
        </span>
      </span>
    </a>
  );
}
