import Image from "next/image";
import { Store, Croissant, Smartphone, MapPin } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

const aboutChips = [
  { icon: Store, label: "سوبرماركت متكامل" },
  { icon: Croissant, label: "مخبز وحلويات طازجة" },
  { icon: Smartphone, label: "تجربة تسوق رقمية" },
];

export default function About() {
  return (
    <section id="about" className="bg-white py-16 md:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-16 px-4 sm:px-6 lg:grid-cols-2 lg:gap-14">
        <Reveal className="relative">
          <div className="relative">
            <Image
              src="/images/about-exterior.webp"
              alt="واجهة متجر درة أبحر المركزية"
              width={1400}
              height={1050}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-[0_24px_50px_-16px_rgb(10_42_74/0.35)]"
            />
            <Image
              src="/images/about-interior.webp"
              alt="أحد أروقة سوبرماركت درة أبحر من الداخل"
              width={900}
              height={1600}
              sizes="(max-width: 640px) 40vw, 220px"
              className="absolute -bottom-10 start-4 hidden w-52 rotate-2 rounded-2xl border-4 border-white object-cover shadow-[0_20px_45px_-14px_rgb(10_42_74/0.4)] sm:block md:w-56"
            />
            <div className="absolute -top-6 end-4 flex items-center gap-2.5 rounded-2xl bg-white px-4 py-3 shadow-[0_16px_40px_-12px_rgb(10_42_74/0.3)] ring-1 ring-slate-100">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                <MapPin size={17} />
              </span>
              <span className="leading-tight">
                <span className="block text-sm font-bold text-ink-900">أبحر</span>
                <span className="block text-xs font-medium text-slate-500">منطقة جازان</span>
              </span>
            </div>
          </div>
        </Reveal>

        <div className="flex flex-col items-start gap-6">
          <SectionHeading
            align="start"
            kicker="من نحن"
            title="درة أبحر… وجهتك لاحتياجاتك اليومية"
          />
          <Reveal delay={0.1}>
            <p className="text-base leading-9 text-slate-600 md:text-[17px]">
              في قلب أبحر بمنطقة جازان، تقدّم درة أبحر تجربة تسوّق متكاملة تجمع
              بين السوبرماركت والمخبز تحت سقف واحد؛ من الخضراوات والفواكه
              إلى المواد الغذائية ومستلزمات المنزل، ومن الخبز والمخبوزات
              الطازجة إلى الحلويات الشرقية التي يعشقها الجميع.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <p className="text-base leading-9 text-slate-600 md:text-[17px]">
              والآن نقرّبها إليك أكثر: مع تطبيق درة أبحر تصبح تسوقتك أسهل
              وأسرع — تصفّح الأقسام، تابع العروض، اطلب ما تحتاجه، وتابع
              طلبك حتى يصل إلى باب منزلك.
            </p>
          </Reveal>
          <Reveal delay={0.26}>
            <ul className="flex flex-wrap gap-3">
              {aboutChips.map((chip) => (
                <li
                  key={chip.label}
                  className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-4 py-2 text-[13.5px] font-bold text-brand-700 ring-1 ring-brand-100"
                >
                  <chip.icon size={15} />
                  {chip.label}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.34}>
            <a
              href="#features"
              className="inline-flex items-center gap-2 text-[15px] font-bold text-brand-600 transition-colors hover:text-brand-700"
            >
              تعرّف على ميزات التطبيق
              <span aria-hidden="true">←</span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
