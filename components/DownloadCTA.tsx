import Image from "next/image";
import { CheckCircle2, Truck, BadgePercent } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import GooglePlayButton from "./GooglePlayButton";

const chips = [
  { icon: CheckCircle2, text: "تحميل مجاني" },
  { icon: Truck, text: "طلبات داخل أحياء أبحر" },
  { icon: BadgePercent, text: "عروض تتجدد باستمرار" },
];

export default function DownloadCTA() {
  return (
    <section id="download" className="bg-white pb-16 md:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-bl from-brand-600 via-brand-700 to-brand-900 px-6 py-16 text-center shadow-[0_32px_70px_-24px_rgb(11_53_88/0.7)] md:px-16 md:py-20">
            <Image
              src="/images/cta-facade.webp"
              alt=""
              width={1200}
              height={1600}
              aria-hidden="true"
              sizes="100vw"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-10"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 start-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-brand-400/25 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-32 end-[-6rem] h-72 w-72 rounded-full bg-fresh-500/15 blur-3xl"
            />

            <div className="relative flex flex-col items-center gap-7">
              <span className="relative inline-flex" aria-hidden="true">
                <span className="absolute -inset-4 rounded-[36px] bg-white/25 blur-lg" />
                <span className="relative flex h-[104px] w-[104px] items-center justify-center rounded-[30px] bg-white p-2.5 shadow-[0_20px_50px_-12px_rgb(0_0_0/0.5)]">
                  <Image
                    src="/images/app-icon.webp"
                    alt=""
                    width={128}
                    height={128}
                    sizes="80px"
                    className="h-full w-full rounded-[22px] object-cover"
                  />
                </span>
              </span>
              <SectionHeading
                tone="light"
                align="center"
                kicker="حمّل التطبيق"
                title="تجربة تسوّق أسهل تبدأ من هاتفك!"
              />
              <p className="max-w-xl text-base leading-8 text-white/80 md:text-lg">
                نزّل تطبيق درة أبحر مجاناً من Google Play، وابدأ أول طلب لك
                خلال دقائق — تصفّح، اطلب، وتابع وصول احتياجاتك إلى باب منزلك.
              </p>
              <GooglePlayButton theme="light" size="lg" label="حمّل التطبيق الآن" />
              <ul className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3">
                {chips.map((chip) => (
                  <li
                    key={chip.text}
                    className="flex items-center gap-2 text-[13.5px] font-medium text-white/85"
                  >
                    <chip.icon size={16} className="text-white" />
                    {chip.text}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
