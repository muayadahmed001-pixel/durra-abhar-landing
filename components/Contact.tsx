import Image from "next/image";
import {
  MapPin,
  Smartphone,
  Phone,
  AtSign,
  Music2,
  Ghost,
  ThumbsUp,
  Mail,
  MessageCircle,
  Download,
} from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { siteConfig } from "@/lib/site.config";

const contact = siteConfig.contact;

const socialItems = [
  { url: contact.instagram, label: "إنستغرام", Icon: AtSign },
  { url: contact.tiktok, label: "تيك توك", Icon: Music2 },
  { url: contact.snapchat, label: "سناب شات", Icon: Ghost },
  { url: contact.facebook, label: "فيسبوك", Icon: ThumbsUp },
  { url: contact.whatsapp, label: "واتساب", Icon: MessageCircle },
].filter((item): item is { url: string; label: string; Icon: typeof AtSign } => Boolean(item.url));

export default function Contact() {
  return (
    <section id="contact" className="bg-surface py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          kicker="تواصل معنا"
          title="نحن قريبون منك"
          description="نسعد بزيارتك للمتجر وخدمتك عبر التطبيق — ونسعد بتواصلك عبر قنواتنا الرسمية."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <Reveal>
            <div className="group h-full overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-slate-100 transition-all duration-300 hover:shadow-[0_20px_45px_-18px_rgb(23_105_181/0.3)]">
              <div className="relative">
                <Image
                  src="/images/contact-store.webp"
                  alt="واجهة متجر درة أبحر ليلاً"
                  width={1200}
                  height={900}
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute bottom-3 start-3 inline-flex items-center gap-1.5 rounded-full bg-ink-900/70 px-3 py-1.5 text-[11px] font-medium text-white backdrop-blur-sm">
                  <MapPin size={12} />
                  أبحر — منطقة جازان
                </span>
              </div>
              <div className="p-6">
                <h3 className="font-heading text-lg font-bold text-ink-900">
                  زورونا في المتجر
                </h3>
                <p className="mt-2 text-[14px] leading-7 text-slate-600">
                  {siteConfig.serviceArea}
                </p>
                <p className="mt-2 text-[13px] font-bold text-fresh-600">
                  {siteConfig.hours}
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="flex h-full flex-col rounded-3xl bg-gradient-to-b from-brand-600 to-brand-800 p-7 text-white shadow-[0_20px_45px_-18px_rgb(23_105_181/0.45)]">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15">
                <Smartphone size={22} />
              </span>
              <h3 className="mt-5 font-heading text-lg font-bold">
                الطلبات عبر التطبيق
              </h3>
              <p className="mt-2 flex-1 text-[14px] leading-7 text-white/80">
                أسرع طريقة للحصول على احتياجاتك اليومية هي عبر تطبيق درة أبحر —
                تصفّح، اطلب، وتابع طلبك حتى باب منزلك.
              </p>
              <a
                href={siteConfig.playStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-brand-800 transition-all hover:-translate-y-0.5 hover:bg-slate-50"
              >
                <Download size={16} strokeWidth={2.4} />
                حمّل التطبيق من Google Play
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="flex h-full flex-col rounded-3xl bg-white p-7 shadow-sm ring-1 ring-slate-100">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                <Phone size={22} />
              </span>
              <h3 className="mt-5 font-heading text-lg font-bold text-ink-900">
                قنوات التواصل
              </h3>

              {contact.phone || contact.email || socialItems.length > 0 ? (
                <ul className="mt-4 flex flex-col gap-3">
                  {contact.phone && (
                    <li>
                      <a
                        href={`tel:${contact.phone.replace(/\s/g, "")}`}
                        className="flex items-center gap-3 rounded-xl bg-surface px-4 py-3 text-[14px] font-bold text-ink-900 transition-colors hover:bg-brand-50"
                      >
                        <Phone size={16} className="text-brand-600" />
                        <span dir="ltr">{contact.phone}</span>
                      </a>
                    </li>
                  )}
                  {contact.email && (
                    <li>
                      <a
                        href={`mailto:${contact.email}`}
                        className="flex items-center gap-3 rounded-xl bg-surface px-4 py-3 text-[14px] font-bold text-ink-900 transition-colors hover:bg-brand-50"
                      >
                        <Mail size={16} className="text-brand-600" />
                        <span dir="ltr">{contact.email}</span>
                      </a>
                    </li>
                  )}
                  {socialItems.map((item) => (
                    <li key={item.label}>
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 rounded-xl bg-surface px-4 py-3 text-[14px] font-bold text-ink-900 transition-colors hover:bg-brand-50"
                      >
                        <item.Icon size={16} className="text-brand-600" />
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-4 flex-1 text-[14px] leading-8 text-slate-600">
                  حالياً أسرع قناتين للتواصل: زيارة المتجر في أبحر، أو استخدام
                  التطبيق لطلباتك. وسيتم إدراج أرقام الهاتف وواتساب وحسابات
                  التواصل الرسمية هنا فور توفرها.
                </p>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
