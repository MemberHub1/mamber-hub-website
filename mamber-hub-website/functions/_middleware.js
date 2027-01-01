// Site-wide SEO for https://mamberdigitalsolutions.com (runs on every request).
//
// 1. Host: the custom domain is the one canonical site. Requests to the old
//    mamber-hub-website.pages.dev address and to www.mamberdigitalsolutions.com
//    get a permanent (301) redirect to https://mamberdigitalsolutions.com.
//    Paths in NO_REDIRECT keep answering on every host (Firebase sign-in helper,
//    API functions, school apps, verification files), because apps and sign-in
//    flows call them directly.
// 2. Head: every known page gets its own title, description, canonical and
//    Open Graph tags in the server HTML, so Google and link-preview bots see
//    them without running JavaScript. Guides also get their text.
// 3. Unknown paths answer with a real 404 and noindex instead of the app
//    shell with status 200 (soft 404).

import { GUIDE_PAGES, guideHtml } from "../src/guides.js";

const SITE = "https://mamberdigitalsolutions.com";
const OLD_HOSTS = ["mamber-hub-website.pages.dev", "www.mamberdigitalsolutions.com"];

const NO_REDIRECT = [
  "/__/",
  "/api/",
  "/school-app",
  "/school-admin",
  "/assets/",
  "/google",
  "/whatsapp/",
  "/favicon",
  "/app-ads.txt",
  "/ads.txt",
  "/robots.txt",
  "/sitemap.xml",
];

const PAGES = {
  ...GUIDE_PAGES,
  "/": {
    title: "Mamber Digital Solutions | Mamber Hub & School Management System, Lahore",
    description:
      "Mamber Digital Solutions, Lahore: apps for communities, schools and small businesses. Mamber Hub, School Management System, Qamar Diagnostic Lab, Food POS, GORENTO rent a car and VANLY van manager.",
  },
  "/about": {
    title: "About Mamber Digital Solutions | Software Company in Lahore",
    description:
      "Mamber Digital Solutions is a software company in Lahore that builds Mamber Hub, the School Management System, Qamar Diagnostic Lab, Food POS, GORENTO and VANLY.",
  },
  "/contact": {
    title: "Contact Mamber Digital Solutions | Lahore",
    description:
      "Contact Mamber Digital Solutions in Lahore on WhatsApp at 0318-7630194 or by email at supportmemberhub@gmail.com.",
  },
  "/mamber-hub": {
    title: "Mamber Hub Paid Video Groups App | Mamber Digital Solutions",
    description:
      "Mamber Hub: Android app for paid video groups. Teachers, academies and creators run their own group; members join with a monthly plan through Google Play.",
  },
  "/school-management": {
    title: "School Management System for Private Schools | Mamber Digital Solutions",
    description:
      "Bilingual Urdu and English school management system for private schools: admissions, attendance, timetable, exams, fees and reports. 7-day free demo, then Rs 10,000 a year.",
  },
  "/school-management/privacy-policy": {
    title: "School Management Privacy Policy | Mamber Digital Solutions",
    description: "Privacy policy for the School Management System by Mamber Digital Solutions.",
  },
  "/qissabaaz/privacy-policy": {
    title: "Qissabaaz Privacy Policy | Mamber Digital Solutions",
    description: "Privacy policy for the Qissabaaz short-drama app by Mamber Digital Solutions.",
    noindex: true,
  },
  "/qissabaaz/terms": {
    title: "Qissabaaz Terms and Conditions | Mamber Digital Solutions",
    description: "Terms and conditions for using the Qissabaaz short-drama app by Mamber Digital Solutions.",
    noindex: true,
  },
  "/qissabaaz/child-safety": {
    title: "Qissabaaz Child Safety Standards | Mamber Digital Solutions",
    description: "Child safety standards for the Qissabaaz short-drama app by Mamber Digital Solutions.",
    noindex: true,
  },
  "/qissabaaz/delete-account": {
    title: "Delete Your Qissabaaz Account | Mamber Digital Solutions",
    description: "How to delete your Qissabaaz account and data, in the app or on this page.",
    noindex: true,
  },
  "/food-pos": {
    title: "Food POS: Offline Billing App for Pizza and Burger Shops | Qamar Sons",
    description:
      "Food POS is an offline billing (point of sale) app for pizza and burger shops, by Qamar Sons in Lahore. Ask for a demo on WhatsApp.",
  },
  "/diagnostic-lab": {
    title: "Qamar Diagnostic Lab Software for Laboratories | Mamber Digital Solutions",
    description:
      "Windows software for diagnostic laboratories: patients, billing, sample collection, results, pathologist approval and printed reports. Works without internet. 7-day demo.",
  },
  "/vanly": {
    title: "VANLY Van and Pick & Drop Manager App | Mamber Digital Solutions",
    description:
      "VANLY: free Android app for school van, office van and pick & drop owners. Passengers, monthly fees, fuel, expenses, maintenance and profit reports. Coming soon on Google Play.",
  },
  "/vanly/privacy": {
    title: "VANLY Privacy Policy | Mamber Digital Solutions",
    description: "How the VANLY app keeps your pick & drop records on your phone, and how Google AdMob and Google Play handle ads and VANLY Premium.",
  },
  "/vanly/delete-account": {
    title: "Delete Your VANLY Account | Mamber Digital Solutions",
    description: "How to delete your VANLY account and all of its data from your phone.",
  },
  "/gorento": {
    title: "GORENTO Car Rental Management App for Rent a Car | Mamber Digital Solutions",
    description:
      "GORENTO: Android app for rent a car businesses in Pakistan. Vehicles, bookings, customers, drivers, payments, expenses and reports. Free for up to 3 vehicles. Coming soon on Google Play.",
  },
  "/privacy-policy": {
    title: "Privacy Policy | Mamber Digital Solutions",
    description: "Privacy policy of Mamber Digital Solutions, Lahore, for its apps and website.",
  },
  "/terms": {
    title: "Terms and Conditions | Mamber Digital Solutions",
    description: "Terms and conditions for using the apps and website of Mamber Digital Solutions, Lahore.",
  },
  "/delete-account": {
    title: "Delete Your Mamber Hub Account | Mamber Digital Solutions",
    description: "How to delete your Mamber Hub account and data, in the app or on this page.",
  },
};

// Closed or renamed pages and files: permanent redirects.
const MOVED = {
  "/qissabaaz": "/",
  "/pick-drop-manager": "/vanly",
  "/downloads/PickDropManager.apk": "/vanly",
  "/burger-point": "/food-pos",
  "/downloads/BurgerPoint.apk": "/downloads/FoodPOS.apk",
  "/downloads/BurgerPoint-Computer.zip": "/downloads/FoodPOS-Computer.zip",
};

const NOT_FOUND = {
  title: "Page not found | Mamber Digital Solutions",
  description: "This page does not exist. Go to the Mamber Digital Solutions home page.",
  noindex: true,
};

const isExcluded = (pathname) => NO_REDIRECT.some((prefix) => pathname.startsWith(prefix));

const normalisePath = (pathname) =>
  pathname.length > 1 && pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;

function rewriteHead(response, meta, canonical, status, rootHtml = "") {
  const robots = meta.noindex ? "noindex, nofollow" : "index, follow";
  const rewritten = new HTMLRewriter()
    .on("title", { element: (el) => el.setInnerContent(meta.title) })
    .on('meta[name="description"]', { element: (el) => el.setAttribute("content", meta.description) })
    .on('meta[name="robots"]', { element: (el) => el.setAttribute("content", robots) })
    .on('link[rel="canonical"]', { element: (el) => el.setAttribute("href", canonical) })
    .on('meta[property="og:title"]', { element: (el) => el.setAttribute("content", meta.title) })
    .on('meta[property="og:description"]', { element: (el) => el.setAttribute("content", meta.description) })
    .on('meta[property="og:url"]', { element: (el) => el.setAttribute("content", canonical) })
    .on("#root", { element: (el) => { if (rootHtml) el.setInnerContent(rootHtml, { html: true }); } })
    .transform(response);

  const headers = new Headers(rewritten.headers);
  headers.delete("content-length");
  return new Response(rewritten.body, { status, headers });
}

export async function onRequest(context) {
  const { request, next } = context;
  const url = new URL(request.url);
  const excluded = isExcluded(url.pathname);

  // 1. Old host and www: permanent redirect to the custom domain.
  if (
    OLD_HOSTS.includes(url.hostname) &&
    !excluded &&
    (request.method === "GET" || request.method === "HEAD")
  ) {
    return Response.redirect(SITE + url.pathname + url.search, 301);
  }

  const moved = MOVED[normalisePath(url.pathname)];
  if (moved) return Response.redirect(SITE + moved, 301);

  const response = await next();

  // App downloads (APK, zip) are files, not pages: keep them out of Google's index.
  if (url.pathname.startsWith("/downloads/")) {
    const headers = new Headers(response.headers);
    headers.set("X-Robots-Tag", "noindex");
    return new Response(response.body, { status: response.status, headers });
  }

  if (excluded) return response;

  const contentType = response.headers.get("content-type") || "";
  if (!contentType.includes("text/html")) return response;

  // 2. Known pages: their own head tags.
  const path = normalisePath(url.pathname);
  const meta = PAGES[path];
  if (meta) {
    const canonical = path === "/" ? `${SITE}/` : `${SITE}${path}`;
    return rewriteHead(response, meta, canonical, response.status, guideHtml(path));
  }

  // 3. Unknown pages: real 404 with noindex. Files (with an extension) pass through.
  if (/\.[a-z0-9]+$/i.test(url.pathname)) return response;
  const status = response.status === 200 ? 404 : response.status;
  return rewriteHead(response, NOT_FOUND, `${SITE}/`, status);
}
