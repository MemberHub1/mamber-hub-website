// Central place for all external links used on the website.
//
// NEW APP OR UPDATE CHECKLIST: whenever an app is added or updated, update it in ALL of these
// so the website, the WhatsApp bot and the AI chat agent always know the same facts:
//   1. this file (links, version, size)        2. src/pages/<App>.jsx and src/pages/Home.jsx (apps list)
//   3. src/main.jsx (route)                     4. src/pageTitles.js + functions/_middleware.js (titles)
//   5. public/sitemap.xml                       6. src/pages/SiteFooter.jsx (footer link)
//   7. functions/whatsapp/webhook.js (WhatsApp menu)   8. src/chatAgent.js (AI agent facts + menu numbers)

export const COMPANY_NAME = "Mamber Digital Solutions";
// Company logo: the MDS / MEMBER DIGITAL SOLUTIONS logo, recoloured to the site palette (public/assets/brand/).
export const COMPANY_LOGO = "/assets/brand/mds-logo-light.png";            // light backgrounds
export const COMPANY_LOGO_WHITE = "/assets/brand/mds-logo-dark.png"; // dark header / footer
export const COMPANY_LOGO_STACKED = "/assets/brand/mds-logo-light.png";
// Square mark used as the icon for every social account (WhatsApp, Facebook, Instagram, TikTok).
export const MDS_SOCIAL_MARK = "/assets/brand/mds-social-512.png";

// School Management System
// The Windows installer is attached to a fixed GitHub release tag (school-v1.0.3)
// that is NOT marked "latest", so the Mamber Hub "latest" APK link keeps working.
export const SCHOOL_VERSION = "1.0.3";
export const SCHOOL_WIN_SIZE = "131 MB";
export const SCHOOL_WIN_URL =
  "https://github.com/MemberHub1/mamber-hub-website/releases/download/school-v1.0.3/School-Management-System-Setup-1.0.3.exe";
export const SCHOOL_WEB_URL = "/school-app/";
export const SCHOOL_ICON = "/assets/school-logo-192.jpg";
export const SCHOOL_LOGO_WIDE = "/assets/school-logo.jpg";
// Windows installer 1.0.3 (subscription page, teacher login, email sign-in, 7-day demo) is published on GitHub.
export const SCHOOL_WIN_READY = true;
// 7-day free demo, then a yearly subscription (School Management only). Same price as PRICE_PKR in the app.
export const SCHOOL_DEMO_DAYS = 7;
export const SCHOOL_PRICE_PKR = 10000;
export const SCHOOL_PAY_NUMBER = "0316-7630171"; // EasyPaisa and JazzCash
// Every GitHub release must attach the app as "MamberHub.apk" so this link
// always downloads the newest version.
export const APK_URL =
  "https://github.com/MemberHub1/mamber-hub-website/releases/latest/download/MamberHub.apk";

export const MIN_ANDROID = "Android 8.0+";

// Google Play: paste the Play Store link here once the app is published.
// While it is empty the site offers the APK download; when it is filled in,
// every Download button opens Google Play instead.
export const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.mamberhub.app";
export const DOWNLOAD_URL = PLAY_STORE_URL || APK_URL;
export const DOWNLOAD_LABEL = PLAY_STORE_URL ? "Get it on Google Play" : "Download APK";

// Mamber Hub (Dec 2026): paid video groups. Every group has its own monthly fee, set per group,
// with a Basic plan (ads) and a Premium plan (no ads), paid through Google Play.
export const SUPPORT_EMAIL = "supportmemberhub@gmail.com";
export const SUPPORT_PHONE = "+923187630194";
export const WHATSAPP_URL = "https://wa.me/923187630194";
// Each app's WhatsApp button opens a chat with that app's name already in the first message.
const waLink = (text) => `${WHATSAPP_URL}?text=${encodeURIComponent(text)}`;
export const WA_MAMBER_HUB = waLink("Assalam o Alaikum, mujhe Mamber Hub ke bare mein maloomat chahiye.");
export const WA_MH_GROUP = waLink("Assalam o Alaikum, mujhe Mamber Hub par apna paid group banwana hai. Maloomat chahiye.");
export const WA_SCHOOL = waLink("Assalam o Alaikum, mujhe School Management System ke demo aur price ke bare mein maloomat chahiye.");
export const WA_BURGER_POINT = waLink("Assalam o Alaikum, mujhe Food POS app ke demo aur price ke bare mein maloomat chahiye.");

// Food POS (earlier name: Burger Point): offline POS for pizza and burger shops. Demo on WhatsApp for now.
export const BP_NAME = "Food POS";
export const BP_LOGO = "/assets/burger-point/logo.svg"; // the app's own logo (its launcher icon)
// Food POS downloads, served from public/downloads/.
// Android app (APK, 3.6 MB) and the computer version (zip with FoodPOS.html and a launcher .bat).
export const BP_APK_URL = "/downloads/FoodPOS.apk";
export const BP_COMPUTER_URL = "/downloads/FoodPOS-Computer.zip";

// Qamar Diagnostic Lab: laboratory software for Windows.
// Every lab gets its own installer with its name on the reports. The download here is a demo copy
// ("Demo Laboratory"), attached to a fixed GitHub release tag that is NOT marked "latest", so the
// Mamber Hub "latest" APK link keeps working. Never upload a real lab's installer.
export const DL_NAME = "Qamar Diagnostic Lab";
export const DL_LOGO = "/assets/diagnostic-lab/logo.svg";
export const DL_VERSION = "2.2.2";
export const DL_WIN_SIZE = "185 MB";
export const DL_DEMO_DAYS = 7;
export const DL_WIN_URL =
  "https://github.com/MemberHub1/mamber-hub-website/releases/download/lab-v2.2.2/Qamar-Diagnostic-Lab-Demo-Setup-2.2.2.exe";
// Set to true once the file above is attached to the published release; until then every
// download button becomes "Get the demo on WhatsApp".
export const DL_WIN_READY = false;
export const WA_LAB = waLink("Assalam o Alaikum, mujhe Qamar Diagnostic Lab software ke demo aur price ke bare mein maloomat chahiye.");

export const WEBSITE_URL = "https://mamberdigitalsolutions.com/";

// Mamber Digital Solutions accounts (same links as the app's Support page).
export const SOCIAL_LINKS = [
  { key: "whatsapp", label: "WhatsApp Channel", href: "https://whatsapp.com/channel/0029Vb8gwbm4yltS5a7z6j2k" },
  { key: "facebook", label: "Facebook", href: "https://www.facebook.com/share/18pKxuso9s/" },
  { key: "instagram", label: "Instagram", href: "https://www.instagram.com/mamberdigitalsolutions/" },
  { key: "tiktok", label: "TikTok", href: "https://www.tiktok.com/@mamberdigitalsolutions" },
];

// Qissabaaz was closed in Dec 2026. Only its policy pages stay online (not linked, not indexed).
export const QZ_NAME = "Qissabaaz";
export const QZ_LOGO = "/assets/qissabaaz-logo.png";
export const QZ_DELETE_URL = "https://drama-app-api.supportmemberhub.workers.dev/account/delete";

// GORENTO: car rental (rent a car) management app for Android. In closed testing on Google Play.
// GR_PLAY_URL: paste the Play Store link once the app is live in production; until then
// every GORENTO button shows "Coming soon on Google Play".
export const GR_NAME = "GORENTO";
export const GR_LOGO = "/assets/gorento/logo.png"; // the app's Play Store icon
export const GR_PACKAGE = "com.mamber.gorento";
export const GR_PLAY_URL = "";
export const GR_PLANS = [
  { id: "basic", name: "Basic", price: 0, vehicles: 3, tagline: "Free forever for small fleets.",
    features: ["Up to 3 vehicles", "Bookings, customers & drivers", "Monthly reports"] },
  { id: "starter", name: "Starter", price: 4999, vehicles: 15, tagline: "For a growing rent a car.",
    features: ["Up to 15 vehicles", "Everything in Basic", "All reports & PDF invoices"] },
  { id: "professional", name: "Professional", price: 9999, vehicles: 50, badge: "Most popular", tagline: "For large fleets and teams.",
    features: ["Up to 50 vehicles", "Everything in Starter", "Team & permissions"] },
];
export const WA_GORENTO = waLink("Assalam o Alaikum, mujhe GORENTO (Rent a Car app) ke bare mein maloomat chahiye.");

// VANLY: vehicle and pick & drop manager for Android, free with ads. In review for closed testing on Google Play.
// VN_PLAY_URL: paste the Play Store link once the app is live in production; until then
// every VANLY button shows "Coming soon on Google Play".
export const VN_NAME = "VANLY";
export const VN_LOGO = "/assets/vanly/logo.png"; // the app's Play Store icon
export const VN_PACKAGE = "com.mamber.vanly";
export const VN_PLAY_URL = "";
export const WA_VANLY = waLink("Assalam o Alaikum, mujhe VANLY app ke bare mein maloomat chahiye.");
