import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Features from "@/components/Features";
import Experience from "@/components/Experience";
import Promotions from "@/components/Promotions";
import Delivery from "@/components/Delivery";
import WhyUs from "@/components/WhyUs";
import DownloadCTA from "@/components/DownloadCTA";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { siteConfig } from "@/lib/site.config";

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Store",
    name: siteConfig.name,
    alternateName: ["أسواق درة أبحر المركزية", "Dorat Abhar Central Markets"],
    url: siteConfig.url,
    logo: `${siteConfig.url}/images/app-icon.webp`,
    image: [`${siteConfig.url}/images/hero-facade.webp`, `${siteConfig.url}/images/app-icon.webp`],
    description: siteConfig.seo.description,
    openingHours: "Mo-Su 00:00-23:59",
    address: {
      "@type": "PostalAddress",
      addressLocality: "أبحر",
      addressRegion: "جازان",
      addressCountry: "SA",
    },
    areaServed: siteConfig.deliveryAreas.map((area) => ({
      "@type": "Place",
      name: area,
    })),
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    inLanguage: "ar",
  },
  {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    name: `تطبيق ${siteConfig.name}`,
    operatingSystem: "Android",
    applicationCategory: "ShoppingApplication",
    downloadUrl: siteConfig.playStoreUrl,
    image: `${siteConfig.url}/images/app-icon.webp`,
    inLanguage: "ar",
    description:
      "تطبيق درة أبحر للتسوق: تصفّح المنتجات، استعرض العروض، اطلب واحتياجاتك وصولاً إلى باب منزلك.",
  },
];

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main id="top">
        <Hero />
        <About />
        <Features />
        <Experience />
        <Promotions />
        <Delivery />
        <WhyUs />
        <DownloadCTA />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
