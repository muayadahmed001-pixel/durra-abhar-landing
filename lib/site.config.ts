/**
 * الإعدادات المركزية لموقع درة أبحر
 * ------------------------------------------------------------------
 * هذا هو الملف الوحيد الذي تحتاج لتعديله لتحديث:
 *  - بيانات التواصل (الهاتف / واتساب / حسابات التواصل الاجتماعي)
 *  - رابط الموقع النهائي (عند ربط نطاق مخصص على Vercel)
 *  - أحياء التوصيل
 * بعد تعديل البيانات تظهر تلقائياً في قسم "تواصل معنا" وفي الفوتر.
 */
export const siteConfig = {
  name: "درة أبحر",
  nameLatin: "Durra Abhar",
  tagline: "كل احتياجاتك اليومية… أقرب إليك",
  description:
    "سوبرماركت ومخبز درة أبحر في أبحر — منطقة جازان، وتطبيق تسوّق يوصل احتياجاتك اليومية إلى باب منزلك.",
  /** رابط الموقع النهائي — حدّثه إذا ربطت نطاقاً مخصصاً */
  url: "https://durra-abhar-kdlx.zai-ai.site",
  /** الرابط الرسمي الوحيد لتحميل التطبيق (Google Play فقط — لا يوجد إصدار iOS) */
  playStoreUrl:
    "https://play.google.com/store/apps/details?id=com.durraabhar.app",
  serviceArea: "أبحر — منطقة جازان، المملكة العربية السعودية",
  /** كما هو معلن على واجهة المتجر */
  hours: "في خدمتكم ٢٤ ساعة",
  deliveryAreas: ["أبحر الشمالية", "أبحر الجنوبية"],
  /** بيانات التواصل — أدخل القيم الحقيقية عند توفرها (null = مخفي) */
  contact: {
    phone: null as string | null, // مثال: "+9665XXXXXXXX"
    whatsapp: null as string | null, // مثال: "https://wa.me/9665XXXXXXXX"
    email: null as string | null, // مثال: "info@durraabhar.sa"
    instagram: null as string | null, // مثال: "https://instagram.com/durraabhar"
    tiktok: null as string | null,
    snapchat: null as string | null,
    facebook: null as string | null,
  },
  nav: [
    { label: "الرئيسية", href: "#top" },
    { label: "من نحن", href: "#about" },
    { label: "ميزات التطبيق", href: "#features" },
    { label: "تجربة التطبيق", href: "#experience" },
    { label: "خدمة التوصيل", href: "#delivery" },
    { label: "تواصل معنا", href: "#contact" },
  ],
  seo: {
    title:
      "درة أبحر | سوبرماركت ومخبز أبحر — كل احتياجاتك اليومية أقرب إليك",
    description:
      "درة أبحر — سوبرماركت ومخبز في أبحر بمنطقة جازان. حمّل تطبيق درة أبحر من Google Play: تصفّح آلاف المنتجات، تابع العروض والخصومات، اطلب احتياجاتك اليومية ووصّلها حتى باب منزلك داخل أبحر الشمالية وأبحر الجنوبية.",
    keywords: [
      "درة أبحر",
      "أسواق درة أبحر المركزية",
      "سوبرماركت أبحر",
      "مخبز أبحر",
      "توصيل طلبات أبحر",
      "أبحر الشمالية",
      "أبحر الجنوبية",
      "تطبيق درة أبحر",
      "Durra Abhar",
      "أبحر جازان",
    ],
  },
};
