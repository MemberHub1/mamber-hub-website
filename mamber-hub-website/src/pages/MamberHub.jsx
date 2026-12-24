import React from "react";
import {
  BarChart3, Bell, Check, ChevronDown, EyeOff, Heart, MessageCircle, MessagesSquare, PlayCircle,
  ShieldCheck, Store, UploadCloud, Users,
} from "lucide-react";
import AppHeader from "./AppHeader";
import SiteFooter, { SOCIAL_ICONS, SOCIAL_COLORS } from "./SiteFooter";
import {
  DOWNLOAD_LABEL, DOWNLOAD_URL, MIN_ANDROID, SOCIAL_LINKS, SUPPORT_PHONE, WA_MAMBER_HUB, WA_MH_GROUP,
} from "../links";

// Facts on this page follow the Google Play listing and /terms (paid groups, Dec 2026).
const MH_LOGO = "/assets/mamber-hub-logo.png";

const memberFeatures = [
  { icon: PlayCircle, title: "Watch in the app", text: "Join a group and watch all of its videos inside Mamber Hub." },
  { icon: Heart, title: "Like & comment", text: "React to videos and comment. Only your first name is shown." },
  { icon: Bell, title: "Notifications", text: "Know as soon as a new video arrives in your group." },
  { icon: EyeOff, title: "Private groups", text: "Members can't see who else is in a group." },
];

const adminFeatures = [
  { icon: Users, title: "Your own group", text: "Contact us and we set up a paid group in your name." },
  { icon: UploadCloud, title: "Upload videos", text: "Upload your own videos, with your own thumbnail." },
  { icon: BarChart3, title: "Earnings dashboard", text: "See members, plans, renewal dates and what you receive." },
  { icon: ShieldCheck, title: "Protected videos", text: "Videos play only in the app, with a watermark. Screen recording is blocked." },
];

const memberSteps = [
  ["1", "Install", "Get Mamber Hub from Google Play and sign up free with Google or email."],
  ["2", "Open the group", "Use the invite link your group admin sent you."],
  ["3", "Choose a plan", "Pick Basic or Premium and pay through Google Play."],
  ["4", "Watch", "The group's videos open in the app. The plan renews monthly until you cancel."],
];

const plans = [
  { name: "Basic", text: "All videos of the group.", points: ["All group videos", "Like and comment", "Includes ads"] },
  { name: "Premium", text: "The same videos, without ads.", points: ["All group videos", "Like and comment", "No ads"] },
];

// Screens from the Google Play listing (sample data).
const screens = [
  { src: "/assets/mamber-hub/mh-groups.jpg", label: "Join paid groups" },
  { src: "/assets/mamber-hub/mh-plans.jpg", label: "Choose Basic or Premium" },
  { src: "/assets/mamber-hub/mh-videos.jpg", label: "Members-only videos" },
  { src: "/assets/mamber-hub/mh-admin.jpg", label: "Admin panel & earnings" },
  { src: "/assets/mamber-hub/mh-upload.jpg", label: "Upload videos" },
  { src: "/assets/mamber-hub/mh-members.jpg", label: "Your members" },
];

const faqs = [
  ["Is the app free to download?", "Yes. Downloading the app and creating an account are free. You pay only when you join a paid group."],
  ["How much does a group cost?", "Every group has its own monthly fee. You see the price in the app before you pay."],
  ["How do I pay, and how do I cancel?",
    "You pay through Google Play and the plan renews every month. Cancel any time in Play Store → Payments & subscriptions; the group stays open until the end of the month you paid for."],
  ["How can I get my own group?",
    "Message us on WhatsApp and we set it up in your name. There is no joining fee for group admins. Google Play and Mamber Hub keep their share of each member's payment, and the rest is your earning."],
  ["What kind of videos can a group have?",
    "Classes, courses, entertainment and more, as long as the content is your own and follows Google Play rules and the law. A new group's first videos are checked before members see them."],
  ["How do I get help?", "Report a problem or chat with support inside the app, or message us on WhatsApp."],
  ["How can I delete my account?", "First cancel your group plan in Play Store → Payments & subscriptions, so you are not charged again. Then open the app, go to Profile and tap “Delete my account”."],
];

function PlayButton({ className = "btn primary" }) {
  return (
    <a className={className} href={DOWNLOAD_URL} target="_blank" rel="noreferrer"><Store size={19} /> {DOWNLOAD_LABEL}</a>
  );
}

function Cards({ list }) {
  return (
    <div className="feature-grid">
      {list.map(({ icon: Icon, title, text }) => (
        <article className="feature-card" key={title}>
          <div className="icon"><Icon size={25} /></div>
          <h3>{title}</h3>
          <p>{text}</p>
        </article>
      ))}
    </div>
  );
}

export default function MamberHub() {
  React.useEffect(() => {
    const { hash } = window.location;
    if (hash) setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView(), 0);
    else window.scrollTo(0, 0);
  }, []);

  return (
    <div className="site company">
      <AppHeader
        logo={MH_LOGO}
        name="Mamber"
        nameEm="Hub"
        links={[
          { href: "#members", label: "For Members" },
          { href: "#admins", label: "For Group Admins" },
          { href: "#screens", label: "App Screens" },
          { href: "#pricing", label: "Plans" },
          { href: "#faq", label: "FAQ" },
        ]}
        cta={{ href: "#download", label: "Get the App" }}
      />
      <main id="top">
        <section className="hero company-hero">
          <div className="hero-copy">
            <img className="bp-logo" src={MH_LOGO} alt="Mamber Hub logo" width="96" height="96" style={{ borderRadius: 22 }} />
            <p className="eyebrow">MEMBERS TOGETHER, GROWTH FOREVER</p>
            <h1>Mamber Hub<br /><span>Paid Video Groups</span></h1>
            <p className="hero-text">
              Teachers, academies and creators run their own paid video group. Members join with a
              monthly plan through Google Play and watch the group's videos in the app.
            </p>
            <div className="actions">
              <PlayButton />
              <a className="btn outline" href={WA_MH_GROUP} target="_blank" rel="noreferrer">
                <MessageCircle size={18} /> Start Your Own Group
              </a>
            </div>
            <div className="mh-meta" style={{ marginTop: 14 }}>
              <span>Free to download</span>
              <span>{MIN_ANDROID}</span>
              <span>Pay with Google Play</span>
            </div>
          </div>
        </section>

        <section id="members" className="section light">
          <p className="eyebrow center">FOR MEMBERS</p>
          <h2>Join a group and <span>watch</span></h2>
          <Cards list={memberFeatures} />
        </section>

        <section id="admins" className="section centered">
          <p className="eyebrow center">FOR GROUP ADMINS</p>
          <h2>Run your own <span>paid group</span></h2>
          <p className="section-sub">Your members pay monthly through Google Play. You upload, the app takes care of payments and renewals.</p>
          <Cards list={adminFeatures} />
          <div className="actions" style={{ justifyContent: "center", marginTop: 28 }}>
            <a className="btn dark" href={WA_MH_GROUP} target="_blank" rel="noreferrer">
              <MessagesSquare size={18} /> Ask for a group on WhatsApp
            </a>
          </div>
        </section>

        <section id="screens" className="section light">
          <p className="eyebrow center">APP SCREENS</p>
          <h2>A closer look at <span>the app</span></h2>
          <p className="section-sub">Shown with sample data. Every group sets its own prices.</p>
          <div className="bp-shots">
            {screens.map(({ src, label }) => (
              <figure key={label}>
                <img src={src} alt={`Mamber Hub app: ${label}`} width="540" height="960" loading="lazy" />
                <figcaption>{label}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section id="how" className="section process">
          <p className="eyebrow center">SIMPLE PROCESS</p>
          <h2>How to <span>Join</span></h2>
          <div className="steps">
            {memberSteps.map(([num, title, text]) => (
              <div className="step" key={num}>
                <div className="step-num">{num}</div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="pricing" className="section light">
          <p className="eyebrow center">PLANS</p>
          <h2>Two plans in <span>every group</span></h2>
          <p className="section-sub">Each group has its own monthly fee, shown in the app before you pay.</p>
          <div className="plans-grid">
            {plans.map((p) => (
              <article className={p.name === "Premium" ? "plan-card premium" : "plan-card"} key={p.name}>
                <h3>{p.name}</h3>
                <p className="plan-tagline">{p.text}</p>
                <ul className="plan-features">
                  {p.points.map((x) => <li key={x}><Check size={17} /> {x}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="download" className="section centered">
          <p className="eyebrow center">GET THE APP</p>
          <h2>Mamber Hub on <span>Google Play</span></h2>
          <p className="section-sub">For Android phones. Free to download.</p>
          <div className="actions" style={{ justifyContent: "center" }}>
            <PlayButton />
            <a className="btn dark" href={WA_MAMBER_HUB} target="_blank" rel="noreferrer">
              <MessageCircle size={19} /> Ask on WhatsApp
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
            <p className="eyebrow">WANT YOUR OWN GROUP?</p>
            <h2>Talk to Us on WhatsApp</h2>
            <p>Tell us what you teach or make, and we will set up your paid group.</p>
          </div>
          <a className="btn white" href={WA_MH_GROUP} target="_blank" rel="noreferrer">
            <MessageCircle size={19} /> {SUPPORT_PHONE}
          </a>
        </section>
      </main>
      <SiteFooter variant="company" />
    </div>
  );
}
