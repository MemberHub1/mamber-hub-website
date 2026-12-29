import React from "react";
import {
  AlertTriangle, BadgeCheck, Banknote, ChevronDown, ClipboardList, DatabaseBackup, Download, FlaskConical,
  MessageCircle, Monitor, Network, Printer, Stethoscope, TestTubes, Users, WifiOff,
} from "lucide-react";
import AppHeader from "./AppHeader";
import SiteFooter from "./SiteFooter";
import {
  DL_DEMO_DAYS, DL_LOGO, DL_NAME, DL_VERSION, DL_WIN_READY, DL_WIN_SIZE, DL_WIN_URL, SUPPORT_PHONE, WA_LAB,
} from "../links";

const points = [
  { icon: WifiOff, title: "Works without internet", text: "The software and its data are on your lab's own computer." },
  { icon: Printer, title: "Your lab's name on every report", text: "Each lab gets its own copy with its name, address and phone on reports and bills." },
  { icon: Network, title: "Several computers together", text: "Reception, the lab and the pathologist can work on the same data over the lab's network." },
  { icon: Users, title: "A login for every person", text: "You choose what each staff member may see and do, and important actions are recorded." },
];

const features = [
  { icon: ClipboardList, title: "Patients", text: "Register patients, find them by name, phone or ID, and see their earlier visits." },
  { icon: Banknote, title: "Billing and payment slips", text: "Bills with discount and balance. A patient who pays later gets a slip with a barcode for the cashier." },
  { icon: FlaskConical, title: "Test catalog", text: "Your tests, prices and reference ranges by age and gender. Common tests such as CBC, LFT and RFT are already in it." },
  { icon: TestTubes, title: "Sample collection", text: "Each sample gets its own number, and you see which samples are still pending." },
  { icon: BadgeCheck, title: "Results and approval", text: "High and Low results are marked. The technician verifies, the pathologist approves, then the report is released." },
  { icon: Printer, title: "Reports", text: "Print on A4 or save as PDF to send on WhatsApp. A corrected report keeps its earlier versions." },
  { icon: Stethoscope, title: "Doctors", text: "Referring doctors and their commission, with a printed statement." },
  { icon: DatabaseBackup, title: "Backups", text: "Automatic backups, with a second copy on a USB drive or another computer." },
];

// Screens with made-up patients (public/assets/diagnostic-lab/).
const screens = [
  { src: "dl-dashboard.jpg", label: "Dashboard" },
  { src: "dl-billing.jpg", label: "Billing" },
  { src: "dl-patients.jpg", label: "Patients" },
  { src: "dl-samples.jpg", label: "Sample collection" },
  { src: "dl-approval.jpg", label: "Report approval" },
  { src: "dl-catalog.jpg", label: "Test catalog" },
];

const steps = [
  DL_WIN_READY
    ? { num: "1", title: "Download", text: "Download the demo and open the setup file on a Windows computer." }
    : { num: "1", title: "Ask for the demo", text: "Message us on WhatsApp, and open the setup file we send you on a Windows computer." },
  { num: "2", title: "Get your code", text: "Send us the Device ID shown on the screen on WhatsApp. We send you the demo code." },
  { num: "3", title: "Try it", text: `Use every feature for ${DL_DEMO_DAYS} days with made-up patients.` },
  { num: "4", title: "Get your lab's copy", text: "We make a copy with your lab's name, address and phone on the reports." },
];

const faqs = [
  ["Can I use the demo for real patients?",
    "No. The demo prints “Demo Laboratory” on reports and bills. For real work we make a copy with your lab's own name."],
  ["We already use this software. Can we install the demo to update?",
    "No. Never install the demo on a computer that already has the software, because it would replace your lab's copy. Message us on WhatsApp and we will send your own update."],
  ["Does it need internet?",
    "No. Registration, billing, results and printing work without internet. You need internet only for things like WhatsApp."],
  ["Where is our patients' data kept?",
    "On your lab's own computer. It is not sent to us. Turn on the second backup copy, so the data is safe if that computer breaks."],
  ["Windows says “Windows protected your PC”. What should I do?",
    "This message appears for new apps that Windows does not know yet. If you got the file from us, click “More info”, then “Run anyway”."],
  ["How much does it cost?",
    "Ask for the price on WhatsApp at 0318-7630194."],
];

function DemoButton({ className = "btn primary" }) {
  if (!DL_WIN_READY) {
    return (
      <a className={className} href={WA_LAB} target="_blank" rel="noreferrer">
        <MessageCircle size={18} /> Get the Demo on WhatsApp
      </a>
    );
  }
  return <a className={className} href={DL_WIN_URL}><Download size={18} /> Download Demo for Windows</a>;
}

export default function DiagnosticLab() {
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="site company">
      <AppHeader
        logo={DL_LOGO}
        name="Qamar"
        nameEm="Diagnostic Lab"
        links={[
          { href: "#screens", label: "Screens" },
          { href: "#features", label: "Features" },
          { href: "#how", label: "How it Works" },
          { href: "#faq", label: "FAQ" },
        ]}
        cta={{ href: "#download", label: "Get the Demo" }}
      />
      <main id="top">
        <section className="hero company-hero">
          <div className="hero-copy">
            <img className="bp-logo" src={DL_LOGO} alt="" width="96" height="96" />
            <p className="eyebrow">SOFTWARE FOR DIAGNOSTIC LABORATORIES</p>
            <h1>{DL_NAME}<br /><span>From Sample to Report</span></h1>
            <p className="hero-text">
              Register the patient, make the bill, collect the sample, enter the results and print the
              approved report, all in one Windows program that works without internet.
            </p>
            <div className="actions">
              <DemoButton />
              {DL_WIN_READY
                ? <a className="btn outline" href={WA_LAB} target="_blank" rel="noreferrer"><MessageCircle size={18} /> Ask on WhatsApp</a>
                : <a className="btn outline" href="#screens">See the Screens</a>}
            </div>
          </div>
        </section>

        <section id="screens" className="section centered">
          <p className="eyebrow center">SCREENS</p>
          <h2>A closer look at <span>the software</span></h2>
          <p className="section-sub">Real screens, with made-up patients.</p>
          <div className="dl-shots">
            {screens.map(({ src, label }) => (
              <figure key={label}>
                <img src={`/assets/diagnostic-lab/${src}`} alt={`${DL_NAME}: ${label}`} width="1366" height="768" loading="lazy" />
                <figcaption>{label}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="section light centered">
          <p className="eyebrow center">PRINTED REPORT</p>
          <h2>The report <span>your patient gets</span></h2>
          <p className="section-sub">A sample report. Your copy prints your own lab's name and details.</p>
          <div className="dl-report">
            <img src="/assets/diagnostic-lab/dl-report.jpg" alt="Sample laboratory report on A4 paper" width="1000" height="1415" loading="lazy" />
          </div>
        </section>

        <section className="section centered">
          <p className="eyebrow center">WHY THIS SOFTWARE</p>
          <h2>Made for <span>a working lab</span></h2>
          <div className="feature-grid">
            {points.map(({ icon: Icon, title, text }) => (
              <article className="feature-card" key={title}>
                <div className="icon"><Icon size={25} /></div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="features" className="section light">
          <p className="eyebrow center">FEATURES</p>
          <h2>Everything from <span>reception to report</span></h2>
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
          <h2>Start with a <span>{DL_DEMO_DAYS}-day demo</span></h2>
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

        <section id="download" className="section light centered">
          <p className="eyebrow center">GET THE SOFTWARE</p>
          <h2>Get <span>the demo</span></h2>
          <p className="section-sub">The software starts after you enter the code we send you on WhatsApp.</p>
          <div className="actions" style={{ justifyContent: "center" }}>
            <DemoButton />
            {DL_WIN_READY && <a className="btn dark" href={WA_LAB} target="_blank" rel="noreferrer"><MessageCircle size={18} /> Get the demo code</a>}
          </div>
          <div className="mh-meta" style={{ justifyContent: "center", marginTop: 14 }}>
            <span><Monitor size={14} /> Windows 10 or 11 (64-bit)</span>
            <span>Version {DL_VERSION}</span>
            <span>{DL_WIN_SIZE}</span>
          </div>
          <div className="notice">
            <AlertTriangle size={20} />
            <p>
              Already using this software in your lab? <strong>Do not install the demo on that computer.</strong> It
              would replace your lab's copy. Message us on WhatsApp for your update.
            </p>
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

        <section className="cta">
          <div>
            <p className="eyebrow">WANT IT FOR YOUR LAB?</p>
            <h2>Talk to Us on WhatsApp</h2>
            <p>Ask for the price, the demo code or help with the first setup.</p>
          </div>
          <a className="btn white" href={WA_LAB} target="_blank" rel="noreferrer">
            <MessageCircle size={19} /> {SUPPORT_PHONE}
          </a>
        </section>
      </main>
      <SiteFooter variant="company" />
    </div>
  );
}
