import Image from "next/image";
import { MapPin, Clock, Truck, BadgePercent } from "lucide-react";
import GooglePlayButton from "./GooglePlayButton";
import PhoneMockup from "./PhoneMockup";
import Reveal from "./Reveal";
import { siteConfig } from "@/lib/site.config";

const trustItems = [
  { icon: Clock, text: siteConfig.hours },
  { icon: Truck, text: "توصيل داخل أحياء أبحر" },
  { icon: BadgePercent, text: "عروض داخل التطبيق" },
];

export default function Hero() {
  return (
    <section
      className="relative overflow-hidden bg-gradient-to-b from-brand-50 via-white to-white"
      aria-label="مقدمة الموقع"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 end-[-10rem] h-96 w-96 rounded-full bg-brand-100/70 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 start-[-12rem] h-80 w-80 rounded-full bg-brand-50 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-4 pb-16 pt-[104px] sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:pb-24 lg:pt-[120px]">
        <div className="flex flex-col items-start gap-7">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[13px] font-bold text-brand-700 shadow-sm ring-1 ring-brand-100">
              <MapPin size={15} className="text-brand-600" />
              سوبرماركت ومخبز — أبحر، منطقة جازان
            </span>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="font-heading text-[2.5rem] font-extrabold leading-[1.15] text-ink-900 md:text-5xl md:leading-[1.12]">
              كل احتياجاتك اليومية…
              <br />
              <span className="bg-gradient-to-l from-brand-600 to-brand-400 bg-clip-text text-transparent">
                أقرب إليك
              </span>
            </h1>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="max-w-xl text-base leading-8 text-slate-600 md:text-lg md:leading-9">
              درة أبحر — سوبرماركت ومخبز يخدم أحياء أبحر بمنطقة جازان. الآن
              أصبحت تسوقتك أسهل مع تطبيق درة أبحر: تصفّح آلاف المنتجات، تابع
              العروض والخصومات، أضف مشترياتك إلى السلة وأتمم طلبك — وصولاً
              إلى باب منزلك.
            </p>
          </Reveal>

          <Reveal delay={0.24} className="flex flex-wrap items-center gap-4">
            <GooglePlayButton size="lg" />
            <a
              href="#features"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-4 text-[15px] font-bold text-ink-900 shadow-sm transition-all hover:-translate-y-1 hover:border-brand-300 hover:text-brand-700"
            >
              استكشف الميزات
            </a>
          </Reveal>

          <Reveal delay={0.32}>
            <ul className="flex flex-wrap items-center gap-x-7 gap-y-3 pt-2">
              {trustItems.map((item) => (
                <li
                  key={item.text}
                  className="flex items-center gap-2 text-[13.5px] font-medium text-slate-600"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                    <item.icon size={15} />
                  </span>
                  {item.text}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.2} className="relative">
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -inset-5 rounded-[2.5rem] bg-gradient-to-br from-brand-200/60 to-transparent blur-lg"
            />
            <Image
              src="/images/hero-facade.webp"
              alt="واجهة أسواق درة أبحر المركزية في أبحر ليلاً"
              width={1600}
              height={1200}
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="relative aspect-[4/3] w-full rounded-[2rem] object-cover shadow-[0_28px_60px_-18px_rgb(10_42_74/0.45)]"
            />

            {/* بطاقة الأيقونة الرسمية للتطبيق */}
            <div className="animate-float absolute -top-5 start-6 hidden items-center gap-3 rounded-2xl bg-white p-3 shadow-[0_16px_40px_-12px_rgb(10_42_74/0.35)] ring-1 ring-slate-100 sm:flex">
              <Image
                src="/images/app-icon.webp"
                alt="أيقونة تطبيق درة أبحر الرسمية"
                width={96}
                height={96}
                sizes="48px"
                className="h-12 w-12 rounded-xl object-cover shadow-[0_4px_12px_rgb(23_105_181/0.3)]"
              />
              <span className="text-start leading-tight">
                <span className="block text-sm font-bold text-ink-900">
                  التطبيق الرسمي
                </span>
                <span className="block text-xs font-medium text-brand-600">
                  درة أبحر — Google Play
                </span>
              </span>
            </div>

            {/* هاتف يعرض شاشة حقيقية من التطبيق */}
            <div className="absolute -bottom-10 end-2 w-[155px] sm:w-[185px] lg:-end-6 lg:w-[205px]">
              <PhoneMockup className="w-full">
                <Image
                  src="/images/app-screen-home.webp"
                  alt="شاشة المنتجات والعروض من تطبيق درة أبحر"
                  width={880}
                  height={1984}
                  sizes="(max-width: 640px) 155px, (max-width: 1024px) 185px, 205px"
                  className="aspect-[1080/2436] w-full object-cover"
                />
              </PhoneMockup>
            </div>

            <div className="animate-float absolute -bottom-6 start-6 hidden items-center gap-3 rounded-2xl bg-white p-4 shadow-[0_16px_40px_-12px_rgb(10_42_74/0.3)] ring-1 ring-slate-100 lg:flex">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-fresh-50 text-fresh-600">
                <Truck size={20} />
              </span>
              <span className="text-start leading-tight">
                <span className="block text-sm font-bold text-ink-900">
                  توصيل حتى باب منزلك
                </span>
                <span className="block text-xs font-medium text-slate-500">
                  داخل أحياء أبحر
                </span>
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
