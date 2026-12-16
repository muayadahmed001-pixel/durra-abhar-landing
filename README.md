# درة أبحر — الموقع الرسمي (Landing Page)

الموقع التسويقي الرسمي لعلامة **درة أبحر** (سوبرماركت ومخبز — أبحر، منطقة جازان، المملكة العربية السعودية).
موقع تعريفي موجّه لتحميل التطبيق من Google Play — لا يوجد أي عملية شراء داخل الموقع.

- الرابط الرسمي للتطبيق: [Google Play](https://play.google.com/store/apps/details?id=com.durraabhar.app)
- اللغة: العربية (RTL كامل)، جاهز لإضافة لغات أخرى لاحقاً.
- التصميم: هوية زرقاء (#1769B5) مع أخضر لخدمة التوصيل وأحمر للعروض فقط.

## التقنيات

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS 4 + خطوط Cairo / Tajawal عبر `next/font`
- lucide-react للأيقونات، framer-motion لحركات الظهور عند التمرير (تحترم `prefers-reduced-motion`)
- Server Components افتراضياً، و`next/image` بصيغ AVIF/WebP

## الأقسام

هيدر ذكي عند التمرير ← الهيرو ← من نحن ← ميزات التطبيق (8 بطاقات) ← تجربة التطبيق (موك هاتف + معرض صور المتجر) ← العروض ← التوصيل (أبحر الشمالية/الجنوبية) ← لماذا درة أبحر ← دعوة التحميل ← تواصل معنا ← الفوتر.

## تحديث البيانات (مهم)

كل البيانات القابلة للتغيّر موجّهة في ملف واحد:

```
lib/site.config.ts
```

- `contact`: أدخل الهاتف / واتساب / البريد / حسابات التواصل عند توفرها — تظهر تلقائياً في قسم «تواصل معنا».
- `url`: حدّثه إذا ربطت نطاقاً مخصصاً.
- `deliveryAreas`: أحياء التوصيل.

## التشغيل محلياً

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # نسخة الإنتاج
```

## النشر على Vercel

1. هذا المستودع على GitHub جاهز للربط.
2. من حسابك في Vercel: **Add New → Project → Import** اختر مستودع `durra-abhar-landing`.
3. اضغط **Deploy** (يُكتشف Next.js تلقائياً دون أي إعدادات).
4. بعد ربط نطاق مخصص: حدّث `url` في `lib/site.config.ts`.

## SEO متضمّن

Metadata كاملة + Open Graph + Twitter Cards + `sitemap.xml` + `robots.txt` + Favicon + بيانات منظمة (JSON-LD: متجر + موقع + تطبيق) + صور محسّنة (WebP) + HTML دلالي.

---

جميع الحقوق محفوظة © 2026 درة أبحر — Google Play وشعار Google Play علامتان تجاريتان لشركة Google LLC.
