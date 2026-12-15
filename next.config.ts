import type { NextConfig } from "next";

// STATIC_EXPORT=1 בונה עותק סטטי של האתר (לתצוגה מקדימה בלבד) בתיקייה out
const isExport = process.env.STATIC_EXPORT === "1";

// מגדיר את תיקיית הפרויקט כשורש, כדי ש־Next לא יחפש חבילות בתיקייה שמעליה
// תאריך הבנייה – כדי שמבצע שתלוי בתאריך יוצג נכון כבר בטעינה הראשונה
const base: NextConfig = {
  turbopack: { root: process.cwd() },
  env: { NEXT_PUBLIC_BUILD_DATE: new Date().toISOString() },
  // לינקים למעקב (למשל mialorshop.com/go/mitchatnim-nati) – נספרים במערכת הניהול ומשם ממשיכים ליעד
  async redirects() {
    return [
      { source: "/go/:slug", destination: "https://mialor-business-manager.vercel.app/go/:slug", permanent: false },
      // removed duplicate product → the same siddur in all colors
      { source: "/product/corduroy-siddur-event", destination: "/product/vd-siddur-corduroy", permanent: true },
      { source: "/product/siddur-corduroy-event", destination: "/product/vd-siddur-corduroy", permanent: true },
      { source: "/product/tehillim-event", destination: "/product/vd-tehillim-corduroy", permanent: true },
      { source: "/product/sefer-dvarim-event", destination: "/product/vd-dvarim-corduroy", permanent: true },
      { source: "/product/:id(siddur-kis-event|tehillim-stone-event|dvarim-stone-event)", destination: "/products", permanent: false },
    ];
  },
};

const nextConfig: NextConfig = isExport
  ? { ...base, output: "export", distDir: ".next-export", images: { unoptimized: true } }
  : base;

export default nextConfig;
