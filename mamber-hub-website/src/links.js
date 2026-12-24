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
// 7-day free demo, then a monthly subscription (School Management only).
export const SCHOOL_DEMO_DAYS = 7;
export const SCHOOL_PRICE_PKR = 1500;
export const SCHOOL_PAY_NUMBER = "0316-7630171"; // EasyPaisa and JazzCash
// Every GitHub release must attach the app as "MamberHub.apk" so this link
// always downloads the newest version.
export const APK_URL =
  "https://github.com/MemberHub1/mamber-hub-website/releases/latest/download/MamberHub.apk";

export const APP_VERSION = "1.0.6";
export const APP_SIZE = "40 MB";
export const MIN_ANDROID = "Android 8.0+";

// Google Play: paste the Play Store link here once the app is published.
// While it is empty the site offers the APK download; when it is filled in,
// every Download button opens Google Play instead.
export const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.mamberhub.app";
export const DOWNLOAD_URL = PLAY_STORE_URL || APK_URL;
export const DOWNLOAD_LABEL = PLAY_STORE_URL ? "Get it on Google Play" : "Download APK";

// Membership plans (same as the app's Subscription screen).
export const PLANS = [
  {
    id: "basic",
    name: "Basic",
    price: 300,
    days: 30,
    tagline: "Everything you need to start watching.",
    features: [
      "All member videos",
      "Member dashboard & profile",
      "Your own referral code",
      "App notifications",
      "Includes ads",
    ],
  },
  {
    id: "premium",
    name: "Premium",
    price: 600,
    days: 30,
    badge: "Best experience",
    tagline: "The full Mamber Hub experience, without ads.",
    features: [
      "Everything in Basic",
      "No ads anywhere in the app",
      "Uninterrupted, ad-free videos",
    ],
  },
];

export const SUPPORT_EMAIL = "supportmemberhub@gmail.com";
export const SUPPORT_PHONE = "+923187630194";
export const WHATSAPP_URL = "https://wa.me/923187630194";
// Each app's WhatsApp button opens a chat with that app's name already in the first message.
const waLink = (text) => `${WHATSAPP_URL}?text=${encodeURIComponent(text)}`;
export const WA_MAMBER_HUB = waLink("Assalam o Alaikum, mujhe Mamber Hub ke bare mein maloomat chahiye.");
export const WA_SCHOOL = waLink("Assalam o Alaikum, mujhe School Management System ke demo aur price ke bare mein maloomat chahiye.");
export const WA_QISSABAAZ = waLink("Assalam o Alaikum, mujhe Qissabaaz app ke bare mein maloomat chahiye.");
export const WA_BURGER_POINT = waLink("Assalam o Alaikum, mujhe Burger Point (Food POS) ke demo aur price ke bare mein maloomat chahiye.");
export const WA_PICK_DROP = waLink("Assalam o Alaikum, mujhe Pick & Drop Manager app ke bare mein maloomat chahiye.");
export const WA_PICK_DROP_COMPANY = waLink("Assalam o Alaikum, hamari transport company ke paas kai gaariyan hain. Pick & Drop Manager company version ke bare mein maloomat chahiye.");

// Burger Point: offline food POS for pizza and burger shops. Demo on WhatsApp for now.
export const BP_NAME = "Burger Point";
export const BP_LOGO = "/assets/burger-point/logo.svg"; // the app's own logo (its launcher icon)
// Burger Point downloads, served from public/downloads/.
// Android app (APK, 3.5 MB) and the computer version (zip with BurgerPoint.html and a launcher .bat).
export const BP_APK_URL = "/downloads/BurgerPoint.apk";
export const BP_COMPUTER_URL = "/downloads/BurgerPoint-Computer.zip";

// Pick & Drop Manager: offline Android app for pick & drop / school van owners.
// All data stays on the user's phone (no server). APK served from public/downloads/.
export const PD_NAME = "Pick & Drop Manager";
export const PD_LOGO = "/assets/pick-drop/logo.svg"; // same artwork as the app's launcher icon
export const PD_APK_URL = "/downloads/PickDropManager.apk";
export const PD_VERSION = "2.1.0";
export const PD_TRIAL_DAYS = 15;
export const PD_PRICE = "Rs 4,000";
export const PD_PERIOD = "6 months";
export const PD_APK_SIZE = "13.6 MB";

export const WEBSITE_URL = "https://mamberdigitalsolutions.com/";

// Mamber Digital Solutions accounts (same links as the app's Support page).
export const SOCIAL_LINKS = [
  { key: "whatsapp", label: "WhatsApp Channel", href: "https://whatsapp.com/channel/0029Vb8gwbm4yltS5a7z6j2k" },
  { key: "facebook", label: "Facebook", href: "https://www.facebook.com/share/18pKxuso9s/" },
  { key: "instagram", label: "Instagram", href: "https://www.instagram.com/mamberdigitalsolutions/" },
  { key: "tiktok", label: "TikTok", href: "https://www.tiktok.com/@mamberdigitalsolutions" },
];

// Qissabaaz (short-drama app, Android). Same plans, policies and delete page as the app.
// QZ_PLAY_URL: paste the Play Store link once the app is live (until then the page shows
// "Coming soon on Google Play"). QZ_APK_URL: only a Play-signed APK (Play Console → App bundle
// explorer → Download signed universal APK), attached to a GitHub release as Qissabaaz.apk.
export const QZ_NAME = "Qissabaaz";
export const QZ_LOGO = "/assets/qissabaaz-logo.png";
export const QZ_BANNER = "/assets/qissabaaz-banner.jpg";
export const QZ_VERSION = "0.8.0";
export const QZ_PLAY_URL = "";
export const QZ_APK_URL = "";
export const QZ_DELETE_URL = "https://drama-app-api.supportmemberhub.workers.dev/account/delete";
export const QZ_PLANS = [
  { id: "free", name: "Free", price: 0, tagline: "Start watching right away, no account needed.",
    features: ["First episodes of every drama", "Like, comment and share", "Includes ads"] },
  { id: "basic", name: "Basic", price: 599, tagline: "Every episode of every drama.",
    features: ["All episodes of all dramas", "My List and watch history", "Includes ads"] },
  { id: "premium", name: "Premium", price: 999, badge: "3 days free", tagline: "Everything, with no ads.",
    features: ["All episodes of all dramas", "No ads anywhere", "3-day free trial for new subscribers"] },
];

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
