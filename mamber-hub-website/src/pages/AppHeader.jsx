import React from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { COMPANY_NAME } from "../links";

// Full top bar for an app page (same look as Mamber Hub, School Management and Qissabaaz):
// the app's logo and name on the left, section links, "All Apps" and a call-to-action button.
// links: [{ href: "#features", label: "Features" }], cta: { href: "#download", label: "Download" }
export default function AppHeader({ logo, name, nameEm, tagline = `by ${COMPANY_NAME}`, links = [], cta }) {
  const [open, setOpen] = React.useState(false);
  const close = () => setOpen(false);

  return (
    <header className="header">
      <a className="brand" href="#top" onClick={close}>
        <img className="brand-logo" src={logo} alt={`${name} ${nameEm || ""} logo`.trim()} />
        <span>
          <strong>{name}{nameEm ? <> <em>{nameEm}</em></> : null}</strong>
          {tagline && <small>{tagline}</small>}
        </span>
      </a>
      <button className="menu-btn" onClick={() => setOpen(!open)} aria-label="Toggle menu">
        {open ? <X size={24} /> : <Menu size={24} />}
      </button>
      <nav className={open ? "nav open" : "nav"}>
        {links.map(({ href, label }) => (
          <a key={href} href={href} onClick={close}>{label}</a>
        ))}
        <Link to="/" onClick={close}>All Apps</Link>
        {cta && <a className="nav-cta" href={cta.href} onClick={close}>{cta.label}</a>}
      </nav>
    </header>
  );
}
