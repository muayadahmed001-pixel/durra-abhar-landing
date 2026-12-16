import Logo from "./Logo";
import { MapPin, Clock, ChevronLeft } from "lucide-react";
import { siteConfig } from "@/lib/site.config";

const quickFeatures = [
  "تصفّح آلاف المنتجات",
  "عروض وخصومات متجددة",
  "تتبع الطلب حتى الباب",
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink-900 text-slate-300">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-12 md:grid-cols-3 md:gap-8">
          <div className="flex flex-col items-start gap-5">
            <Logo light />
            <p className="max-w-xs text-[14px] leading-8 text-slate-400">
              سوبرماركت ومخبز درة أبحر — وجهتك لاحتياجاتك اليومية في أبحر،
              بمنطقة جازان. تسوّق من المتجر أو من التطبيق ووصّل طلبك حتى باب
              منزلك.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/5 px-3.5 py-1.5 text-[12px] font-medium text-slate-300 ring-1 ring-white/10">
                <MapPin size={13} className="text-brand-300" />
                أبحر — جازان
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/5 px-3.5 py-1.5 text-[12px] font-medium text-slate-300 ring-1 ring-white/10">
                <Clock size={13} className="text-fresh-500" />
                {siteConfig.hours}
              </span>
            </div>
          </div>

          <nav aria-label="روابط سريعة">
            <h3 className="font-heading text-base font-bold text-white">روابط سريعة</h3>
            <ul className="mt-5 flex flex-col gap-3">
              {siteConfig.nav.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex items-center gap-1.5 text-[14px] text-slate-400 transition-colors hover:text-white"
                  >
                    <ChevronLeft size={13} className="text-brand-400" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col items-start gap-5">
            <h3 className="font-heading text-base font-bold text-white">
              حمّل تطبيق درة أبحر
            </h3>
            <a
              href={siteConfig.playStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 rounded-xl bg-white/10 px-5 py-3 ring-1 ring-white/20 transition-all hover:-translate-y-0.5 hover:bg-white/15"
              aria-label="حمّل تطبيق درة أبحر من Google Play"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-600 text-white">
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true">
                  <path d="M8 5.14v13.72c0 .8.87 1.29 1.54.88l10.9-6.86c.64-.4.64-1.36 0-1.76L9.54 4.26C8.87 3.85 8 4.34 8 5.14z" />
                </svg>
              </span>
              <span className="flex flex-col items-start leading-tight">
                <span className="text-[11px] font-medium text-white/60">حمّله من</span>
                <span className="font-heading text-lg font-bold" dir="ltr">Google Play</span>
              </span>
            </a>
            <ul className="flex flex-col gap-2">
              {quickFeatures.map((feature) => (
                <li key={feature} className="flex items-center gap-2 text-[13px] text-slate-400">
                  <span className="h-1 w-1 rounded-full bg-brand-400" aria-hidden="true" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-center md:flex-row md:text-start">
          <p className="text-[13px] text-slate-400">
            جميع الحقوق محفوظة © {year} درة أبحر
          </p>
          <p className="text-[11.5px] text-slate-500">
            Google Play وشعار Google Play علامتان تجاريتان مسجّلتان لشركة
            Google LLC.
          </p>
        </div>
      </div>
    </footer>
  );
}
