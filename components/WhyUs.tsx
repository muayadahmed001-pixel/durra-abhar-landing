import type { LucideIcon } from "lucide-react";
import {
  Store,
  Smartphone,
  Package,
  MousePointerClick,
  Truck,
  MessageCircle,
} from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

type Reason = {
  icon: LucideIcon;
  title: string;
  desc: string;
  tone: "brand" | "green";
};

const reasons: Reason[] = [
  {
    icon: Store,
    title: "متجر في قلب أبحر",
    desc: "متجرنا قريب منك ويستقبلك في خدمتكم على مدار الساعة.",
    tone: "brand",
  },
  {
    icon: Smartphone,
    title: "تجربة رقمية متكاملة",
    desc: "تسوّق من هاتفك بسهولة ويسر، من أي مكان وداخل أوقاتك.",
    tone: "brand",
  },
  {
    icon: Package,
    title: "تنوّع كبير في المنتجات",
    desc: "من المواد الغذائية إلى مستلزمات المنزل والمخبوزات الطازجة.",
    tone: "brand",
  },
  {
    icon: MousePointerClick,
    title: "طلب مريح وسهل",
    desc: "خطوات بسيطة وواضحة من التصفّح حتى إتمام الطلب والمتابعة.",
    tone: "brand",
  },
  {
    icon: Truck,
    title: "توصيل حتى الباب",
    desc: "خدمة توصيل من المتجر إلى منزلك داخل أحياء أبحر.",
    tone: "green",
  },
  {
    icon: MessageCircle,
    title: "تواصل سهل",
    desc: "نسعد بزيارتك للمتجر، وبخدمتك عبر التطبيق أولاً بأول.",
    tone: "brand",
  },
];

const toneMap = {
  brand: "bg-brand-50 text-brand-600",
  green: "bg-fresh-50 text-fresh-600",
} as const;

export default function WhyUs() {
  return (
    <section id="why" className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          kicker="لماذا درة أبحر؟"
          title="أسباب تجعلنا خيارك اليومي"
          description="نجمع لك قرب المتجر وسهولة التطبيق في تجربة تسوّق واحدة موثوقة."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason, i) => (
            <Reveal key={reason.title} delay={0.06 * (i % 3)}>
              <div className="group flex h-full items-start gap-4 rounded-2xl border border-slate-100 bg-surface/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-100 hover:bg-white hover:shadow-[0_18px_40px_-16px_rgb(23_105_181/0.25)]">
                <span
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110 ${toneMap[reason.tone]}`}
                >
                  <reason.icon size={22} />
                </span>
                <span>
                  <span className="block font-heading text-lg font-bold text-ink-900">
                    {reason.title}
                  </span>
                  <span className="mt-1.5 block text-[14px] leading-7 text-slate-600">
                    {reason.desc}
                  </span>
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
