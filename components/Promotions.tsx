import Image from "next/image";
import { Tag, BadgePercent } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { siteConfig } from "@/lib/site.config";

const bakeryShots = [
  { src: "/images/bakery-lugaimat.webp", alt: "صينية لقيمات بالقطر من مخبز درة أبحر", label: "لقيمات طازجة" },
  { src: "/images/bakery-baklava.webp", alt: "صينية بقلاوة من مخبز درة أبحر", label: "بقلاوة" },
  { src: "/images/bakery-cakes.webp", alt: "كيك ومعجنات من مخبز درة أبحر", label: "كيك ومعجنات" },
];

export default function Promotions() {
  return (
    <section
      id="promotions"
      className="bg-gradient-to-b from-offer-50/70 via-white to-white py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <Reveal className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-[2.5rem] bg-offer-50"
              />
              <Image
                src="/images/promo-offer.webp"
                alt="رواق العروض داخل متجر درة أبحر مع لافتات عرض خاص"
                width={900}
                height={1600}
                sizes="(max-width: 1024px) 90vw, 40vw"
                className="relative aspect-[9/16] w-full rounded-[2rem] object-cover shadow-[0_24px_50px_-16px_rgb(201_46_46/0.3)]"
              />
              <div className="animate-float absolute -top-5 end-6 flex items-center gap-2 rounded-full bg-offer-500 px-4 py-2.5 text-[13px] font-bold text-white shadow-[0_12px_30px_-8px_rgb(226_58_58/0.6)]">
                <Tag size={15} />
                عرض خاص
              </div>
              <div className="absolute -bottom-6 start-6 max-w-[220px] rounded-2xl bg-white p-4 shadow-[0_16px_40px_-12px_rgb(10_42_74/0.25)] ring-1 ring-slate-100">
                <p className="text-start text-[13px] font-bold text-ink-900">
                  عروض متجددة بانتظام داخل التطبيق
                </p>
                <p className="mt-1 text-start text-xs text-slate-500">
                  على منتجات مختارة من المتجر
                </p>
              </div>
            </div>
          </Reveal>

          <div className="flex flex-col items-start gap-6">
            <SectionHeading
              align="start"
              tone="red"
              kicker="عروض وخصومات"
              title="عروض مميزة… تجدها داخل التطبيق"
            />
            <Reveal delay={0.1}>
              <p className="text-base leading-9 text-slate-600 md:text-[17px]">
                نختار لك الأفضل من أفضل الشركات، ونوفّر لك عروضاً وخصومات
                متجددة على منتجات مختارة من السوبرماركت والمخبز — كلها
                تجدها أولاً بأول داخل تطبيق درة أبحر.
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <ul className="flex flex-col gap-3 text-[14.5px] font-medium text-slate-700">
                <li className="flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-offer-50 text-offer-500">
                    <BadgePercent size={16} />
                  </span>
                  عروض تتغير وتتجدد باستمرار — تفاعل معها قبل انتهائها
                </li>
                <li className="flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-offer-50 text-offer-500">
                    <BadgePercent size={16} />
                  </span>
                  تصفّح قسم العروض داخل التطبيق عند كل زيارة
                </li>
              </ul>
            </Reveal>
            <Reveal delay={0.26}>
              <a
                href={siteConfig.playStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-offer-500 px-6 py-3.5 text-[15px] font-bold text-white shadow-[0_14px_30px_-10px_rgb(226_58_58/0.55)] transition-all hover:-translate-y-1 hover:bg-offer-600"
              >
                تصفّح العروض داخل التطبيق
                <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="currentColor" aria-hidden="true">
                  <path d="M8 5.14v13.72c0 .8.87 1.29 1.54.88l10.9-6.86c.64-.4.64-1.36 0-1.76L9.54 4.26C8.87 3.85 8 4.34 8 5.14z" />
                </svg>
              </a>
            </Reveal>
          </div>
        </div>

        <div className="mt-16 md:mt-20">
          <Reveal className="flex items-center justify-center gap-3">
            <span className="h-px w-12 bg-slate-200" aria-hidden="true" />
            <h3 className="font-heading text-xl font-bold text-ink-900 md:text-2xl">
              من مخبز درة أبحر
            </h3>
            <span className="h-px w-12 bg-slate-200" aria-hidden="true" />
          </Reveal>
          <div className="mt-8 grid gap-4 sm:grid-cols-3 md:gap-5">
            {bakeryShots.map((shot, i) => (
              <Reveal key={shot.src} delay={0.07 * i}>
                <figure className="group relative overflow-hidden rounded-2xl shadow-sm">
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    width={800}
                    height={1063}
                    sizes="(max-width: 640px) 100vw, 33vw"
                    className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-ink-900/75 to-transparent px-4 pb-3.5 pt-10 text-white">
                    <span className="text-sm font-bold">{shot.label}</span>
                    <span className="text-[11px] font-medium text-white/75">
                      يُطلب من داخل التطبيق
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
