import React from "react";
import {
  BarChart3, Bell, Check, ChevronDown, Clock, CloudUpload, FileText, Fuel, Lock, MessageCircle,
  Smartphone, Users, Wallet, WifiOff, Wrench,
} from "lucide-react";
import AppHeader from "./AppHeader";
import SiteFooter, { SOCIAL_ICONS, SOCIAL_COLORS } from "./SiteFooter";
import {
  MIN_ANDROID, SOCIAL_LINKS, SUPPORT_EMAIL, SUPPORT_PHONE, VN_LOGO, VN_NAME, VN_PLAY_URL, WA_VANLY,
} from "../links";

// Google Play button once the listing is live; until then "Coming soon on Google Play".
export function VnGetButton({ className = "btn primary", size = 19 }) {
  if (VN_PLAY_URL) {
    return (
      <a className={className} href={VN_PLAY_URL} target="_blank" rel="noreferrer">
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

const fourPoints = [
  { icon: Wallet, title: "Know who has paid", text: "See paid and pending fees for the month at a glance." },
  { icon: Bell, title: "Reminders on WhatsApp", text: "Open WhatsApp with a ready-made fee reminder for any passenger." },
  { icon: WifiOff, title: "Works offline", text: "Keep your daily records without internet." },
  { icon: Lock, title: "Your data stays with you", text: "Your passenger and fee records are saved on your own phone." },
];

const features = [
  { icon: Users, title: "Passengers", text: "Name, phone, address, pick-up and drop timings and monthly fee." },
  { icon: Wallet, title: "Fee collection", text: "Record fees and see paid, pending and total for each month." },
  { icon: Fuel, title: "Fuel", text: "Every fill-up with litres and amount, and the month's total." },
  { icon: Check, title: "Expenses", text: "Fuel, maintenance, repair, tyres, washing and other costs." },
  { icon: Wrench, title: "Maintenance", text: "History of oil changes, service, tyres and battery." },
  { icon: BarChart3, title: "Reports", text: "Income, expenses and net profit by day, month or custom dates." },
  { icon: FileText, title: "PDF report", text: "Export a monthly or yearly report and share it." },
  { icon: CloudUpload, title: "Backup & restore", text: "Save a backup file and open it on your new phone." },
];

// Screens of the app (public/assets/vanly/), from the Play Store listing.
const screens = [
  { src: "/assets/vanly/vn-dashboard.jpg", label: "Your business at a glance" },
  { src: "/assets/vanly/vn-passengers.jpg", label: "Every passenger and fee" },
  { src: "/assets/vanly/vn-fees.jpg", label: "Collect fees on time" },
  { src: "/assets/vanly/vn-fuel.jpg", label: "Track fuel and litres" },
  { src: "/assets/vanly/vn-reports.jpg", label: "Know your real profit" },
];

const faqs = [
  [`When will ${VN_NAME} be on Google Play?`,
    "Very soon. The app has been sent to Google for testing. Message us on WhatsApp and we will tell you as soon as it is live."],
  ["How much does it cost?", `${VN_NAME} is free to use, with ads.`],
  ["Who is it for?",
    "School van owners, office vans, pick and drop services, college and academy transport, and anyone who carries daily passengers for a monthly fee."],
  ["Does it need internet?", "No, daily record keeping works offline. Ads and WhatsApp reminders need internet."],
  ["Where is my data kept?", "On your own phone. Make a backup file to move your records to a new phone."],
  ["Which phones does it run on?", `Android phones with ${MIN_ANDROID.replace("+", " or newer")}.`],
];

export default function Vanly() {
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="site company">
      <AppHeader
        logo={VN_LOGO}
        name="VANLY"
        nameEm=""
        links={[
          { href: "#screens", label: "App Screens" },
          { href: "#features", label: "Features" },
          { href: "#faq", label: "FAQ" },
        ]}
        cta={{ href: "#download", label: "Get the App" }}
      />
      <main id="top">
        <section className="hero company-hero">
          <div className="hero-copy">
            <img className="bp-logo" src={VN_LOGO} alt={`${VN_NAME} logo`} width="96" height="96" style={{ borderRadius: 22 }} />
            <p className="eyebrow">COMING SOON ON GOOGLE PLAY</p>
            <h1>{VN_NAME}<br /><span>Van &amp; Pick &amp; Drop Manager</span></h1>
            <p className="hero-text">
              Passengers, monthly fees, fuel, expenses, maintenance and profit reports for your school van,
              office van or pick &amp; drop service, in one Android app. For more information, message us on WhatsApp.
            </p>
            <div className="actions">
              <VnGetButton />
              <a className="btn outline" href={WA_VANLY} target="_blank" rel="noreferrer">
                <MessageCircle size={18} /> Ask on WhatsApp
              </a>
            </div>
            <div className="mh-meta" style={{ marginTop: 14 }}>
              <span>Free to use</span>
              <span>{MIN_ANDROID}</span>
              <span>Works offline</span>
            </div>
          </div>
        </section>

        <section className="section light">
          <p className="eyebrow center">INTRODUCTION</p>
          <h2>What is <span>{VN_NAME}</span></h2>
          <p className="section-sub">
            {VN_NAME} replaces the notebook of a van owner. Add your passengers once, mark fees as they are
            paid, and write down fuel and expenses. The dashboard shows this month's income, expenses and
            what you really earned.
          </p>
          <p className="section-sub">
            Developed by Mamber Digital Solutions in Lahore.
          </p>
        </section>

        <section className="section centered">
          <p className="eyebrow center">WHY {VN_NAME}</p>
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
                <img src={src} alt={`${VN_NAME} app: ${label}`} width="540" height="960" loading="lazy" />
                <figcaption>{label}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section id="features" className="section light">
          <p className="eyebrow center">FEATURES</p>
          <h2>Everything your <span>van needs</span></h2>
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

        <section id="download" className="section light">
          <p className="eyebrow center">GET THE APP</p>
          <h2>{VN_NAME} on <span>Google Play</span></h2>
          <p className="section-sub">
            {VN_PLAY_URL
              ? "Install it from Google Play. It is free to use."
              : "The app is coming soon on Google Play. For more information, or to be told as soon as it is live, message us on WhatsApp."}
          </p>
          <div className="actions" style={{ justifyContent: "center" }}>
            <VnGetButton />
            <a className="btn dark" href={WA_VANLY} target="_blank" rel="noreferrer">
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
            <p>Questions about {VN_NAME} for your van service? Message us.</p>
          </div>
          <a className="btn white" href={WA_VANLY} target="_blank" rel="noreferrer">
            <MessageCircle size={19} /> {SUPPORT_PHONE}
          </a>
        </section>
      </main>
      <SiteFooter variant="company" />
    </div>
  );
}
