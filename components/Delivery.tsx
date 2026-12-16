import Image from "next/image";
import { MapPin, Smartphone, Package, Home, Info } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { siteConfig } from "@/lib/site.config";

const deliverySteps = [
  { icon: Smartphone, title: "اطلب من التطبيق", desc: "اختر منتجاتك وأتمم طلبك في دقائق" },
  { icon: Package, title: "نجهّز طلبك", desc: "نختار لك الأفضل من رفوف المتجر" },
  { icon: Home, title: "يصلك حتى الباب", desc: "توصيل إلى منزلك داخل أحياء أبحر" },
];

export default function Delivery() {
  return (
    <section id="delivery" className="bg-gradient-to-b from-fresh-50 to-white py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          tone="green"
          kicker="خدمة التوصيل"
          title="احتياجاتك تصلك حتى باب منزلك"
          description="اطلب من تطبيق درة أبحر وسنجهّز طلبك ونوصله إليك داخل أحياء أبحر — دون أن تخرج من منزلك."
        />

        <div className="mt-12 grid items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <div className="flex flex-col items-start gap-8">
            <Reveal>
              <div className="flex flex-wrap gap-3">
                {siteConfig.deliveryAreas.map((area) => (
                  <span
                    key={area}
                    className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[14px] font-bold text-fresh-600 shadow-sm ring-1 ring-fresh-500/20"
                  >
                    <MapPin size={16} />
                    {area}
                  </span>
                ))}
              </div>
            </Reveal>

            <div className="grid w-full gap-4 sm:grid-cols-3">
              {deliverySteps.map((step, i) => (
                <Reveal key={step.title} delay={0.08 * i}>
                  <div className="h-full rounded-2xl border border-fresh-500/15 bg-white p-5 text-start shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_-14px_rgb(30_158_90/0.35)]">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-fresh-50 text-fresh-600">
                      <step.icon size={20} />
                    </span>
                    <p className="mt-4 font-heading text-[15px] font-bold text-ink-900">
                      {step.title}
                    </p>
                    <p className="mt-1 text-[13px] leading-6 text-slate-600">{step.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.25}>
              <p className="flex items-start gap-2.5 rounded-2xl bg-white/80 p-4 text-[13.5px] leading-7 text-slate-600 ring-1 ring-fresh-500/15">
                <Info size={16} className="mt-1 shrink-0 text-fresh-600" />
                تفاصيل التوصيل (المناطق الدقيقة والأوقات والرسوم إن وُجدت) تظهر
                داخل التطبيق عند إتمام الطلب.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.15} className="relative">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-[2.5rem] bg-fresh-50"
              />
              <Image
                src="/images/delivery-facade.webp"
                alt="واجهة أسواق درة أبحر المركزية — في خدمتكم ٢٤ ساعة"
                width={1200}
                height={900}
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="relative aspect-[4/3] w-full rounded-[2rem] object-cover shadow-[0_24px_50px_-16px_rgb(30_158_90/0.35)]"
              />
              <div className="absolute -bottom-5 start-6 flex items-center gap-2 rounded-full bg-fresh-500 px-4 py-2.5 text-[13px] font-bold text-white shadow-[0_12px_30px_-8px_rgb(30_158_90/0.6)]">
                <span className="h-2 w-2 animate-pulse rounded-full bg-white" aria-hidden="true" />
                {siteConfig.hours}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
