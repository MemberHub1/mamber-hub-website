import React from "react";
import {
  ArrowRight, BarChart3, Bell, CalendarCheck, Car, Check, ChevronDown, Clock, FileText, Languages,
  Lock, MessageCircle, Smartphone, Users, UserCheck, Wallet,
} from "lucide-react";
import AppHeader from "./AppHeader";
import SiteFooter, { SOCIAL_ICONS, SOCIAL_COLORS } from "./SiteFooter";
import {
  GR_LOGO, GR_NAME, GR_PLANS, GR_PLAY_URL, MIN_ANDROID, SOCIAL_LINKS, SUPPORT_EMAIL, SUPPORT_PHONE, WA_GORENTO,
} from "../links";

// Google Play button once the listing is live; until then "Coming soon on Google Play".
export function GrGetButton({ className = "btn primary", size = 19 }) {
  if (GR_PLAY_URL) {
    return (
      <a className={className} href={GR_PLAY_URL} target="_blank" rel="noreferrer">
        <Smartphone size={size} /> Get it on Google Play
      </a>
    );
  }
  return (
    <span className={className + " is-disabled"} aria-disabled="true">
      <Clock size={size} /> Coming soon on Google Play
    </span>
  );
}

const rs = (n) => (n ? `Rs ${n.toLocaleString("en-US")}` : "Free");

const fourPoints = [
  { icon: Car, title: "Your whole fleet", text: "See at a glance which car is available, rented or in service." },
  { icon: CalendarCheck, title: "No double booking", text: "Daily or monthly bookings with pickup and return times. A car can't be booked twice." },
  { icon: FileText, title: "PDF invoices", text: "Make a professional invoice for every booking and share it on WhatsApp." },
  { icon: Lock, title: "Your data stays with you", text: "Everything is saved on your phone, encrypted, with PIN lock and backup." },
];

const features = [
  { icon: Car, title: "Vehicles", text: "Add cars with photos, rent per day, fuel type and seats. Status: Available, Rented or Service." },
  { icon: CalendarCheck, title: "Bookings", text: "Active, upcoming and completed bookings, with status, payments and booking details." },
  { icon: Users, title: "Customers", text: "Contacts, CNIC and full booking history. Call or WhatsApp a customer with one tap." },
  { icon: UserCheck, title: "Drivers", text: "Keep your drivers' details and assign them to bookings." },
  { icon: Wallet, title: "Finance", text: "Payments received, balances due and expenses, so you always know your profit." },
  { icon: BarChart3, title: "Reports", text: "Revenue, bookings, vehicle utilization, expenses and profit & loss." },
  { icon: Bell, title: "Today's schedule", text: "Today's pickups, returns due and overdue alerts on the dashboard." },
  { icon: Users, title: "Team", text: "Your company profile, with team members and permissions." },
  { icon: Languages, title: "English & اردو", text: "Use the app in English or Urdu." },
];

// Screens of the app (public/assets/gorento/), from the Play Store listing.
const screens = [
  { src: "/assets/gorento/gr-splash.jpg", label: "Car rental management" },
  { src: "/assets/gorento/gr-dashboard.jpg", label: "Your business at a glance" },
  { src: "/assets/gorento/gr-vehicles.jpg", label: "Manage your whole fleet" },
  { src: "/assets/gorento/gr-bookings.jpg", label: "Bookings made simple" },
  { src: "/assets/gorento/gr-more.jpg", label: "Finance, reports & team" },
];

const faqs = [
  [`When will ${GR_NAME} be on Google Play?`,
    "The app is in testing on Google Play now and will be available to everyone soon. Message us on WhatsApp and we will tell you as soon as it is live."],
  ["How much does it cost?",
    `Basic is free forever for up to 3 vehicles. Starter is ${rs(4999)} a month for up to 15 vehicles, and Professional is ${rs(9999)} a month for up to 50 vehicles. Paid plans are billed monthly through Google Play.`],
  ["I have more than 50 vehicles.",
    "Message us on WhatsApp and we will talk about a plan for your fleet."],
  ["Where is my data kept?",
    "On your own phone, encrypted. You can lock the app with a PIN and make a backup to restore on a new phone."],
  ["How do I sign up?",
    "Sign up with your Google account (Gmail) and set a password."],
  ["Which phones does it run on?",
    `Android phones with ${MIN_ANDROID.replace("+", " or newer")}.`],
];

export default function Gorento() {
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="site company">
      <AppHeader
        logo={GR_LOGO}
        name="GORENTO"
        nameEm=""
        links={[
          { href: "#screens", label: "App Screens" },
          { href: "#features", label: "Features" },
          { href: "#plans", label: "Plans" },
          { href: "#faq", label: "FAQ" },
        ]}
        cta={{ href: "#download", label: "Get the App" }}
      />
      <main id="top">
        <section className="hero company-hero">
          <div className="hero-copy">
            <img className="bp-logo" src={GR_LOGO} alt={`${GR_NAME} logo`} width="96" height="96" style={{ borderRadius: 22 }} />
            <p className="eyebrow">FOR RENT A CAR BUSINESSES</p>
            <h1>{GR_NAME}<br /><span>Car Rental Management</span></h1>
            <p className="hero-text">
              Vehicles, bookings, customers, drivers, payments, expenses and reports for your rent a car,
              in one Android app. Manage smarter. Drive better.
            </p>
            <div className="actions">
              <GrGetButton />
              <a className="btn outline" href={WA_GORENTO} target="_blank" rel="noreferrer">
                <MessageCircle size={18} /> Ask on WhatsApp
              </a>
            </div>
            <div className="mh-meta" style={{ marginTop: 14 }}>
              <span>Free for up to 3 vehicles</span>
              <span>{MIN_ANDROID}</span>
              <span>English &amp; Urdu</span>
            </div>
          </div>
        </section>

        <section className="section light">
          <p className="eyebrow center">INTRODUCTION</p>
          <h2>What is <span>{GR_NAME}</span></h2>
          <p className="section-sub">
            {GR_NAME} replaces the register and the diary of a rent a car office. Add your cars once, make a
            booking when a customer comes, take payments and share the invoice on WhatsApp. The dashboard
            shows today's pickups and returns, and the reports show what you earned and spent.
          </p>
          <p className="section-sub">
            Made for rent a car businesses in Pakistan. Developed by Mamber Digital Solutions in Lahore.
          </p>
        </section>

        <section className="section centered">
          <p className="eyebrow center">WHY {GR_NAME}</p>
          <h2>Four reasons to <span>use it</span></h2>
          <div className="feature-grid">
            {fourPoints.map(({ icon: Icon, title, text }) => (
              <article className="feature-card" key={title}>
                <div className="icon"><Icon size={25} /></div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="screens" className="section centered">
          <p className="eyebrow center">APP SCREENS</p>
          <h2>A closer look at <span>the app</span></h2>
          <p className="section-sub">Main screens of the app, shown with sample data.</p>
          <div className="bp-shots">
            {screens.map(({ src, label }) => (
              <figure key={label}>
                <img src={src} alt={`${GR_NAME} app: ${label}`} width="540" height="960" loading="lazy" />
                <figcaption>{label}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section id="features" className="section light">
          <p className="eyebrow center">FEATURES</p>
          <h2>Everything your <span>rent a car needs</span></h2>
          <div className="feature-grid">
            {features.map(({ icon: Icon, title, text }) => (
              <article className="feature-card" key={title}>
                <div className="icon"><Icon size={25} /></div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="plans" className="section centered">
          <p className="eyebrow center">PLANS</p>
          <h2>Start <span>free</span></h2>
          <p className="section-sub">Paid plans are billed monthly through Google Play.</p>
          <div className="feature-grid">
            {GR_PLANS.map((p) => (
              <article className="feature-card" key={p.id}>
                {p.badge && <p className="eyebrow">{p.badge.toUpperCase()}</p>}
                <h3>{p.name}</h3>
                <p><strong style={{ fontSize: 24 }}>{rs(p.price)}</strong>{p.price ? " / month" : ""}</p>
                <p>{p.tagline}</p>
                <ul className="app-highlights">
                  {p.features.map((f) => <li key={f}><Check size={16} /> {f}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="download" className="section light">
          <p className="eyebrow center">GET THE APP</p>
          <h2>{GR_NAME} on <span>Google Play</span></h2>
          <p className="section-sub">
            {GR_PLAY_URL
              ? "Install it from Google Play and start free with up to 3 vehicles."
              : "The app is in testing now and is coming soon on Google Play. Message us to be told as soon as it is live."}
          </p>
          <div className="actions" style={{ justifyContent: "center" }}>
            <GrGetButton />
            <a className="btn dark" href={WA_GORENTO} target="_blank" rel="noreferrer">
              <MessageCircle size={19} /> Ask on WhatsApp
            </a>
          </div>
          <div className="mh-meta" style={{ justifyContent: "center", marginTop: 14 }}>
            <span>Support: {SUPPORT_EMAIL}</span>
          </div>
        </section>

        <section id="faq" className="section faq">
          <p className="eyebrow center">HAVE QUESTIONS?</p>
          <h2>Frequently Asked <span>Questions</span></h2>
          <div className="faq-list">
            {faqs.map(([q, a]) => (
              <details className="faq-item" key={q}>
                <summary>{q}<ChevronDown size={18} /></summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="section centered">
          <p className="eyebrow center">FOLLOW US</p>
          <h2>Stay <span>Connected</span></h2>
          <p className="section-sub">News and offers on our social accounts.</p>
          <div className="mh-follow">
            {SOCIAL_LINKS.map(({ key, label, href }) => {
              const Icon = SOCIAL_ICONS[key];
              return (
                <a key={key} href={href} target="_blank" rel="noreferrer">
                  <span style={{ background: SOCIAL_COLORS[key] }}><Icon size={16} /></span> {label}
                </a>
              );
            })}
          </div>
        </section>

        <section className="cta">
          <div>
            <p className="eyebrow">NEED HELP?</p>
            <h2>Talk to Us on WhatsApp</h2>
            <p>Questions about {GR_NAME} for your rent a car? Message us.</p>
          </div>
          <a className="btn white" href={WA_GORENTO} target="_blank" rel="noreferrer">
            <MessageCircle size={19} /> {SUPPORT_PHONE}
          </a>
        </section>
      </main>
      <SiteFooter variant="company" />
    </div>
  );
}
