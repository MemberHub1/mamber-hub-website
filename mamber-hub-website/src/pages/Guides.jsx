import React from "react";
import { Link, useParams } from "react-router-dom";
import PageTopBar from "./PageTopBar";
import SiteFooter from "./SiteFooter";
import AdSlot from "./AdSlot";
import { COMPANY_NAME } from "../links";
import { GUIDES, GUIDES_INDEX, findGuide, guidePath } from "../guides";

const formatDate = (iso) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

function GuideList({ items }) {
  return items.map((g) => (
    <div className="contact-card" key={g.slug}>
      <h2><Link to={guidePath(g.slug)}>{g.title}</Link></h2>
      <p>{g.description}</p>
    </div>
  ));
}

function Shell({ children }) {
  return (
    <>
      <div className="contact-page guide-page">
        <PageTopBar />
        <div className="contact-container">{children}</div>
      </div>
      <SiteFooter variant="company" />
    </>
  );
}

/** /guides: the list of all guides. */
export function GuidesIndex() {
  React.useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <Shell>
      <p className="eyebrow">{COMPANY_NAME.toUpperCase()}</p>
      <h1>Free <span>Guides</span></h1>
      <p className="contact-intro">{GUIDES_INDEX.description}</p>
      <GuideList items={GUIDES} />
    </Shell>
  );
}

function GuideArticle({ guide }) {
  const middle = Math.ceil(guide.sections.length / 2);
  return (
    <Shell>
      <p className="eyebrow">FREE GUIDE</p>
      <h1>{guide.title}</h1>
      <p className="contact-intro">{guide.intro}</p>
      <article className="contact-card guide-article">
        {guide.sections.map((s, i) => (
          <React.Fragment key={s.h}>
            {i === middle && <AdSlot />}
            <h2>{s.h}</h2>
            {(s.p || []).map((t) => <p key={t}>{t}</p>)}
            {s.ul && <ul>{s.ul.map((t) => <li key={t}>{t}</li>)}</ul>}
            {s.ol && <ol>{s.ol.map((t) => <li key={t}>{t}</li>)}</ol>}
            {(s.after || []).map((t) => <p key={t}>{t}</p>)}
          </React.Fragment>
        ))}
        <p className="guide-meta">By {COMPANY_NAME}, Lahore. Updated {formatDate(guide.updated)}.</p>
      </article>
      <div className="contact-card">
        <h2>Software for this</h2>
        <p>{guide.related.text} <Link to={guide.related.to}>{guide.related.label}</Link>.</p>
      </div>
      <h2 className="guide-more">More guides</h2>
      <GuideList items={GUIDES.filter((g) => g !== guide).slice(0, 3)} />
      <p className="contact-intro"><Link to="/guides">See all guides</Link></p>
    </Shell>
  );
}

/** /guides/<slug>: one guide. An unknown address shows the list. */
export default function GuidePage() {
  const { slug } = useParams();
  const guide = findGuide(slug);
  React.useEffect(() => { window.scrollTo(0, 0); }, [slug]);
  // The key gives every guide a fresh page, so its ad is requested again.
  return guide ? <GuideArticle key={slug} guide={guide} /> : <GuidesIndex />;
}
