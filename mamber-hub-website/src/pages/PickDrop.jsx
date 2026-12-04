import React from "react";
import {
  ArrowRight, BarChart3, Bell, Building2, Car, ChevronDown, Download, Fuel, HardDrive, MessageCircle,
  Route, ShieldCheck, Smartphone, Users, Wallet, WifiOff, Wrench,
} from "lucide-react";
import AppHeader from "./AppHeader";
import SiteFooter, { SOCIAL_ICONS, SOCIAL_COLORS } from "./SiteFooter";
import {
  PD_APK_SIZE, PD_APK_URL, PD_LOGO, PD_NAME, PD_VERSION, PD_TRIAL_DAYS, PD_PRICE, PD_PERIOD,
  MIN_ANDROID, SCHOOL_PAY_NUMBER, SOCIAL_LINKS, SUPPORT_EMAIL, SUPPORT_PHONE, WA_PICK_DROP, WA_PICK_DROP_COMPANY,
} from "../links";

const fourPoints = [
  { icon: WifiOff, title: "Works without internet", text: "Every passenger, trip and payment is saved on your phone. No signal needed on the road." },
  { icon: Bell, title: "WhatsApp fee reminders", text: "See who still owes this month's fee and send a polite reminder with one tap." },
  { icon: BarChart3, title: "Know your real profit", text: "Fees received minus fuel, expenses and maintenance, for today, this week or this month." },
  { icon: ShieldCheck, title: "Your data stays with you", text: "No account on our server. Back up to a file and restore it on a new phone any time." },
];

const features = [
  { icon: Users, title: "Passengers", text: "Name, guardian, phone, pickup and drop address, timings and monthly fee. Mark a passenger Active, Paused or Left." },
  { icon: Route, title: "Daily trips", text: "Start a trip with the odometer reading. Mark each passenger Picked, Dropped or Absent, then end the trip." },
  { icon: Wallet, title: "Monthly fees", text: "Record full or partial payments by cash, Easypaisa, JazzCash or bank. The app shows what is still pending." },
  { icon: Fuel, title: "Fuel", text: "Log every fill-up. Fuel cost of each trip is worked out from distance and your vehicle's km per litre." },
  { icon: Wrench, title: "Expenses & maintenance", text: "Oil changes, tyres, repairs, token tax and more, with service reminders by odometer." },
  { icon: Car, title: "Vehicle profile", text: "Registration, seats, fuel type, odometer and average. The odometer updates after every trip." },
  { icon: BarChart3, title: "Reports", text: "Profit and loss, cash flow and running cost per km. Share a report on WhatsApp." },
  { icon: Smartphone, title: "Parent updates on WhatsApp", text: "After a pickup or drop, one tap sends the parent a WhatsApp message: picked up at 7:15, dropped at school." },
  { icon: HardDrive, title: "Backup & restore", text: "Save all data to one file on Google Drive or WhatsApp, and restore it on any phone." },
];

// Screens of the app (public/assets/pick-drop/), shown with sample data.
const screens = [
  { src: "/assets/pick-drop/pd-dashboard.jpg", label: "Dashboard" },
  { src: "/assets/pick-drop/pd-trip.jpg", label: "Live trip and parent message" },
  { src: "/assets/pick-drop/pd-passengers.jpg", label: "Passengers and fees" },
  { src: "/assets/pick-drop/pd-finance.jpg", label: "Fees, fuel and reminders" },
  { src: "/assets/pick-drop/pd-reports.jpg", label: "Profit and vehicle report" },
  { src: "/assets/pick-drop/pd-subscription.jpg", label: "Plan and activation" },
];

const steps = [
  { num: "1", title: "Install", text: `Download the APK and use every feature free for ${PD_TRIAL_DAYS} days.` },
  { num: "2", title: "Set up", text: "Create your account with your name, mobile number and a password. No email needed." },
  { num: "3", title: "Add details", text: "Add your vehicle and your passengers with their monthly fee." },
  { num: "4", title: "Activate", text: `Keep using it with a ${PD_PERIOD} plan for ${PD_PRICE}. Pay, send your Device ID on WhatsApp, enter the code.` },
];

const installSteps = [
  { title: "Download", text: `Tap "Download for Android" on your phone. The first ${PD_TRIAL_DAYS} days are free.` },
  { title: "Install", text: "Open the file. If Android asks, allow installing apps from your browser, then tap Install." },
  { title: "Keep a backup", text: "In the app, open Settings → Back up data once a week and keep the file on Google Drive or WhatsApp." },
];

const faqs = [
  [`Does ${PD_NAME} need internet?`,
    "No. Everything is saved on your phone, so the app works anywhere. Internet is only used when you share a backup or send a WhatsApp message."],
  ["How much does it cost?",
    `Every feature is free for the first ${PD_TRIAL_DAYS} days. After that the plan is ${PD_PRICE} for ${PD_PERIOD}, for one phone.`],
  ["How do I pay and activate?",
    `Send ${PD_PRICE} by Easypaisa or JazzCash to ${SCHOOL_PAY_NUMBER}. Then send the payment screenshot and the Device ID shown in the app to us on WhatsApp at 0318-7630194. We send you a code; enter it in the app (Settings → Subscription).`],
  ["What happens when my plan ends?",
    "The app asks for a new code. Your data stays safe on the phone and everything comes back as soon as you renew."],
  ["I have 10 or more vans. Is there a company version?",
    "Yes. For transport companies we set up a company version where the owner sees every van, driver and fee in one place. Message us on WhatsApp for details and a price."],
  ["Where is my data kept?",
    "Only on your phone. It is not sent to any server. Make a backup file from Settings and keep it on Google Drive or WhatsApp so you never lose it."],
  ["I am changing my phone. What do I do?",
    "On the old phone open Settings → Back up data and send the file to yourself. Install the app on the new phone, set up your account, then Settings → Restore from backup."],
  ["I forgot my password.",
    "On the sign-in screen tap \"Forgot password?\" and enter the mobile number you used when setting up the app."],
  ["How is fuel cost worked out?",
    "Trip distance (from the odometer) divided by your vehicle's km per litre, multiplied by the price from your last fuel entry."],
  ["Can I send fee reminders?",
    "Yes. Finance → Fees lists everyone who still owes money this month. Tap the chat icon to send a WhatsApp reminder with the amount."],
  ["Which phones does it run on?",
    `Android phones with ${MIN_ANDROID.replace("+", " or newer")}.`],
];

export default function PickDrop() {
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="site company">
      <AppHeader
        logo={PD_LOGO}
        name="Pick & Drop"
        nameEm="Manager"
        links={[
          { href: "#screens", label: "App Screens" },
          { href: "#features", label: "Features" },
          { href: "#how", label: "How it Works" },
          { href: "#companies", label: "Companies" },
          { href: "#faq", label: "FAQ" },
        ]}
        cta={{ href: "#download", label: "Download" }}
      />
      <main id="top">
        <section className="hero company-hero">
          <div className="hero-copy">
            <img className="bp-logo" src={PD_LOGO} alt={`${PD_NAME} logo`} width="96" height="96" />
            <p className="eyebrow">FOR PICK &amp; DROP AND SCHOOL VAN OWNERS</p>
            <h1>{PD_NAME}<br /><span>Run Your Van Service</span></h1>
            <p className="hero-text">
              Passengers, daily trips, fuel, expenses and monthly fees in one Android app. See your profit
              every day and send fee reminders on WhatsApp with one tap. Works without internet.
            </p>
            <div className="actions">
              <a className="btn primary" href={PD_APK_URL} download>
                <Download size={18} /> Download for Android
              </a>
              <a className="btn outline" href="#features">See features <ArrowRight size={18} /></a>
            </div>
            <div className="mh-meta" style={{ marginTop: 14 }}>
              <span>{PD_TRIAL_DAYS} days free</span>
              <span>Then {PD_PRICE} / {PD_PERIOD}</span>
              <span>Version {PD_VERSION}</span>
              <span>{MIN_ANDROID}</span>
              <span>APK, {PD_APK_SIZE}</span>
            </div>
          </div>
        </section>

        <section className="section light">
          <p className="eyebrow center">INTRODUCTION</p>
          <h2>What is <span>{PD_NAME}</span></h2>
          <p className="section-sub">
            {PD_NAME} replaces the register book, the fee diary and the fuel notebook of a pick &amp; drop
            service. Add your passengers once, start a trip when you leave, tick off each pickup and drop,
            and the app keeps track of distance, fuel cost and who has paid this month.
          </p>
          <p className="section-sub">
            It is made for school vans, office pick &amp; drop and private transport in Pakistan. All data
            stays on your own phone. Developed by Mamber Digital Solutions in Lahore.
          </p>
        </section>

        <section className="section centered">
          <p className="eyebrow center">WHY {PD_NAME.toUpperCase()}</p>
          <h2>Four reasons <span>drivers use it</span></h2>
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
          <p className="section-sub">See every main screen before you install. Shown with sample data.</p>
          <div className="bp-shots">
            {screens.map(({ src, label }) => (
              <figure key={label}>
                <img src={src} alt={`${PD_NAME} app: ${label}`} width="390" height="905" loading="lazy" />
                <figcaption>{label}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section id="features" className="section light">
          <p className="eyebrow center">FEATURES</p>
          <h2>Everything your <span>van business needs</span></h2>
          <p className="section-sub">Simple enough to use between pickups.</p>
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

        <section id="how" className="section process">
          <p className="eyebrow center">SIMPLE PROCESS</p>
          <h2>Start in <span>Four Steps</span></h2>
          <p className="section-sub">No setup fee and no training needed.</p>
          <div className="steps">
            {steps.map(({ num, title, text }) => (
              <div className="step" key={num}>
                <div className="step-num">{num}</div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="download" className="section light">
          <p className="eyebrow center">GET THE APP</p>
          <h2>Download <span>{PD_NAME}</span></h2>
          <p className="section-sub">{PD_TRIAL_DAYS} days free, then {PD_PRICE} for {PD_PERIOD}. Version {PD_VERSION}, {MIN_ANDROID}.</p>
          <div className="actions" style={{ justifyContent: "center" }}>
            <a className="btn primary" href={PD_APK_URL} download><Download size={19} /> Download for Android</a>
            <a className="btn outline" href={WA_PICK_DROP} target="_blank" rel="noreferrer">
              <MessageCircle size={19} /> Ask on WhatsApp
            </a>
          </div>
          <div className="mh-meta" style={{ justifyContent: "center", marginTop: 14 }}>
            <span>APK file, {PD_APK_SIZE}</span>
            <span>Support: {SUPPORT_EMAIL}</span>
          </div>
          <div className="feature-grid" style={{ marginTop: 34 }}>
            {installSteps.map(({ title, text }) => (
              <article className="feature-card" key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="companies" className="section centered">
          <p className="eyebrow center">FOR TRANSPORT COMPANIES</p>
          <h2>10 or more <span>vans?</span></h2>
          <p className="section-sub">
            Run a pick &amp; drop or school transport company? We set up a company version where the owner sees
            every van, driver, trip and fee in one place, with per-van reports. Message us on WhatsApp for a demo and price.
          </p>
          <div className="actions" style={{ justifyContent: "center" }}>
            <a className="btn primary" href={WA_PICK_DROP_COMPANY} target="_blank" rel="noreferrer">
              <Building2 size={19} /> Company enquiry on WhatsApp
            </a>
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
          <p className="section-sub">News, new videos and offers on our social accounts.</p>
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
            <p>Questions about {PD_NAME} or help setting it up? Message us.</p>
          </div>
          <a className="btn white" href={WA_PICK_DROP} target="_blank" rel="noreferrer">
            <MessageCircle size={19} /> {SUPPORT_PHONE}
          </a>
        </section>
      </main>
      <SiteFooter variant="company" />
    </div>
  );
}
