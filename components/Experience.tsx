import Image from "next/image";
import { Smartphone, PackageSearch, Home } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import PhoneMockup from "./PhoneMockup";
import GooglePlayButton from "./GooglePlayButton";

const steps = [
  {
    icon: Smartphone,
    title: "حمّل التطبيق",
    desc: "نزّل تطبيق درة أبحر مجاناً من Google Play على هاتفك.",
  },
  {
    icon: PackageSearch,
    title: "تصفّح واطلب",
    desc: "اختر منتجاتك من الأقسام المتنوعة، أضفها إلى سلتك وأتمم طلبك.",
  },
  {
    icon: Home,
    title: "استلم عند باب منزلك",
    desc: "تابع حالة طلبك خطوة بخطوة حتى يصلك حيث أنت.",
  },
];

const gallery = [
  { src: "/images/gallery-aisle-1.webp", alt: "رواق منتجات متنوعة داخل متجر درة أبحر" },
  { src: "/images/gallery-aisle-2.webp", alt: "رفوف الشوكولاتة والحلويات داخل المتجر" },
  { src: "/images/gallery-aisle-3.webp", alt: "رواق المستلزمات المنزلية داخل المتجر" },
  { src: "/images/gallery-aisle-4.webp", alt: "رواق العناية الشخصية داخل المتجر" },
];

const screens = [
  {
    src: "/images/app-screen-login.webp",
    alt: "شاشة تسجيل الدخول في تطبيق درة أبحر",
    label: "تسجيل الدخول",
    className: "w-[185px] lg:w-[200px]",
    extra: "lg:-rotate-6 lg:translate-y-8",
    labelExtra: "lg:rotate-6",
  },
  {
    src: "/images/app-screen-home.webp",
    alt: "شاشة الرئيسية — تصفح المنتجات والعروض في تطبيق درة أبحر",
    label: "الرئيسية والمنتجات",
    className: "w-[215px] lg:w-[240px]",
    extra: "z-10",
    labelExtra: "",
  },
  {
    src: "/images/app-screen-account.webp",
    alt: "شاشة الحساب — طلباتي وإعداداتي في تطبيق درة أبحر",
    label: "حسابي وطلباتي",
    className: "w-[185px] lg:w-[200px]",
    extra: "lg:rotate-6 lg:translate-y-8",
    labelExtra: "lg:-rotate-6",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2 lg:gap-12">
          <div className="flex flex-col items-start gap-8">
            <SectionHeading
              align="start"
              kicker="تجربة التطبيق"
              title="تسوّقك اليومي في ثلاث خطوات"
              description="تجربة استخدام سريعة وسلسة صمّمناها لتوصلك من فتح التطبيق إلى استلام طلبك بأقل جهد ممكن."
            />
            <ol className="flex flex-col gap-6">
              {steps.map((step, i) => (
                <Reveal key={step.title} delay={0.08 * i}>
                  <li className="flex items-start gap-4">
                    <span className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-600 text-white shadow-[0_10px_24px_rgb(23_105_181/0.35)]">
                      <step.icon size={20} />
                      {i < steps.length - 1 && (
                        <span
                          aria-hidden="true"
                          className="absolute -bottom-6 start-1/2 h-6 w-px -translate-x-1/2 bg-brand-100"
                        />
                      )}
                    </span>
                    <span className="pt-1">
                      <span className="block font-heading text-lg font-bold text-ink-900">
                        {step.title}
                      </span>
                      <span className="mt-1 block max-w-md text-[14.5px] leading-7 text-slate-600">
                        {step.desc}
                      </span>
                    </span>
                  </li>
                </Reveal>
              ))}
            </ol>
            <Reveal delay={0.3}>
              <GooglePlayButton />
            </Reveal>
          </div>

          <Reveal delay={0.15} className="lg:pb-8">
            <div className="relative isolate">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[260px] w-[260px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-100/50 blur-3xl lg:h-[420px] lg:w-[420px]"
              />
              <div className="flex snap-x snap-mandatory items-center justify-start gap-5 overflow-x-auto pb-6 pt-4 lg:justify-center lg:gap-0 lg:overflow-visible lg:pb-0">
                {screens.map((screen) => (
                  <div
                    key={screen.src}
                    className={`flex shrink-0 snap-center flex-col items-center gap-4 ${screen.extra}`}
                  >
                    <PhoneMockup className={screen.className}>
                      <Image
                        src={screen.src}
                        alt={screen.alt}
                        width={880}
                        height={1984}
                        sizes="(max-width: 1024px) 185px, 240px"
                        className="aspect-[1080/2436] w-full object-cover"
                      />
                    </PhoneMockup>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-4 py-1.5 text-[12.5px] font-bold text-brand-700 ring-1 ring-brand-100 ${screen.labelExtra}`}
                    >
                      {screen.label}
                    </span>
                  </div>
                ))}
              </div>
              <p className="mt-2 hidden text-center text-[13px] font-medium text-slate-500 lg:block">
                لقطات حقيقية من تطبيق درة أبحر — من تسجيل الدخول حتى تتبع طلباتك
              </p>
            </div>
          </Reveal>
        </div>

        <div className="mt-16 md:mt-20">
          <Reveal className="flex items-center justify-center gap-3">
            <span className="h-px w-12 bg-slate-200" aria-hidden="true" />
            <h3 className="font-heading text-xl font-bold text-ink-900 md:text-2xl">
              من داخل متجرنا
            </h3>
            <span className="h-px w-12 bg-slate-200" aria-hidden="true" />
          </Reveal>
          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
            {gallery.map((img, i) => (
              <Reveal key={img.src} delay={0.07 * i}>
                <figure className="group relative overflow-hidden rounded-2xl shadow-sm">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    width={800}
                    height={1422}
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 rounded-2xl bg-gradient-to-t from-ink-900/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />
                </figure>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.2}>
            <p className="mt-6 text-center text-[13.5px] font-medium text-slate-500">
              لقطات حقيقية من أروقة سوبرماركت ومخبز درة أبحر
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
