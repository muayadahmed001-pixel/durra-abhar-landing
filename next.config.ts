import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // تصدير ثابت: الموقع صفحة هبوط تسويقية بالكامل (بدون API/SSR)
  output: "export",
  images: {
    // التصدير الثابت لا يشغّل محسّن الصور — نستخدم صور WebP المُحسّنة مسبقاً
    unoptimized: true,
  },
};

export default nextConfig;
