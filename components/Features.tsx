import type { LucideIcon } from "lucide-react";
import {
  Search,
  LayoutGrid,
  BadgePercent,
  ShoppingCart,
  ClipboardCheck,
  PackageSearch,
  Zap,
  Bike,
} from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import GooglePlayButton from "./GooglePlayButton";

type Feature = {
  icon: LucideIcon;
  title: string;
  desc: string;
  tone: "brand" | "green" | "red";
};

const features: Feature[] = [
  {
    icon: Search,
    title: "تصفّح المنتجات",
    desc: "استعرض آلاف المنتجات من مختلف أقسام المتجر بسهولة ويسر.",
    tone: "brand",
  },
  {
    icon: LayoutGrid,
    title: "أقسام منظمة",
    desc: "تنقّل بين الأقسام المرتبة واعثر على ما تحتاجه بسرعة.",
    tone: "brand",
  },
  {
    icon: BadgePercent,
    title: "العروض والخصومات",
    desc: "تابع العروض والخصومات المتجددة على منتجات مختارة داخل التطبيق.",
    tone: "red",
  },
  {
    icon: ShoppingCart,
    title: "إضافة إلى السلة",
    desc: "أضف مشترياتك إلى السلة بضغطة واحدة وعدّلها متى شئت.",
    tone: "brand",
  },
  {
    icon: ClipboardCheck,
    title: "طلب سريع وسهل",
    desc: "أتمم طلبك بخطوات بسيطة وواضحة دون أي تعقيد.",
    tone: "brand",
  },
  {
    icon: PackageSearch,
    title: "تتبع الطلب",
    desc: "تابع حالة طلبك خطوة بخطوة حتى وصوله إليك.",
    tone: "brand",
  },
  {
    icon: Zap,
    title: "تجربة سلسة وسريعة",
    desc: "واجهة سهلة وتجربة استخدام مصمّمة لراحتك من أول لحظة.",
    tone: "brand",
  },
  {
    icon: Bike,
    title: "خدمة التوصيل",
    desc: "اطلب احتياجاتك وصولاً إلى باب منزلك داخل أحياء أبحر.",
    tone: "green",
  },
];

const toneMap = {
  brand: "bg-brand-50 text-brand-600 group-hover:bg-brand-600 group-hover:text-white",
  green: "bg-fresh-50 text-fresh-600 group-hover:bg-fresh-500 group-hover:text-white",
  red: "bg-offer-50 text-offer-500 group-hover:bg-offer-500 group-hover:text-white",
} as const;

export default function Features() {
  return (
    <section id="features" className="bg-surface py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          kicker="ميزات التطبيق"
          title="كل ما تحتاجه… في تطبيق واحد"
          description="صمّمنا تطبيق درة أبحر ليكون تجربة تسوّقك اليومية الأسهل — من تصفّح المنتجات حتى تتبع طلبك عند باب المنزل."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, i) => (
            <Reveal key={feature.title} delay={0.06 * (i % 4)}>
              <div className="group h-full rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_40px_-16px_rgb(23_105_181/0.25)]">
                <span
                  className={`flex h-12 w-12 items-center justify-center rounded-xl transition-colors duration-300 ${toneMap[feature.tone]}`}
                >
                  <feature.icon size={22} strokeWidth={2} />
                </span>
                <h3 className="mt-5 font-heading text-lg font-bold text-ink-900">
                  {feature.title}
                </h3>
                <p className="mt-2 text-[14.5px] leading-7 text-slate-600">{feature.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <div className="mt-12 flex flex-col items-center justify-between gap-6 rounded-3xl bg-gradient-to-l from-brand-700 to-brand-600 px-8 py-8 text-white shadow-[0_24px_50px_-18px_rgb(23_105_181/0.5)] md:flex-row">
            <p className="text-center font-heading text-xl font-bold md:text-start md:text-2xl">
              كل هذه الميزات وغيرها… في تطبيق درة أبحر
            </p>
            <GooglePlayButton theme="light" label="حمّله الآن" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
