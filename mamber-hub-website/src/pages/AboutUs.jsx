import React from "react";
import { Link } from "react-router-dom";
import PageTopBar from "./PageTopBar";
import { COMPANY_LOGO_STACKED, COMPANY_NAME, SUPPORT_EMAIL, SUPPORT_PHONE, WHATSAPP_URL } from "../links";

const apps = [
  { to: "/mamber-hub", name: "Mamber Hub", text: "paid video groups for teachers, academies and creators." },
  { to: "/school-management", name: "School Management System", text: "school software in English and Urdu, for Windows and the web." },
  { to: "/diagnostic-lab", name: "Qamar Diagnostic Lab", text: "software for diagnostic laboratories, for Windows." },
  { to: "/burger-point", name: "Burger Point", text: "offline food POS for pizza and burger shops." },
  { to: "/gorento", name: "GORENTO", text: "car rental management for rent a car businesses (coming soon on Google Play)." },
  { to: "/vanly", name: "VANLY", text: "van and pick & drop manager (coming soon on Google Play)." },
];

export default function AboutUs() {
  return (
    <div className="contact-page">
      <PageTopBar />
      <div className="contact-container">
        <img className="about-logo" src={COMPANY_LOGO_STACKED} alt={COMPANY_NAME} width="260" height="210" />
        <p className="eyebrow">ABOUT {COMPANY_NAME.toUpperCase()}</p>
        <h1>About <span>Us</span></h1>
        <p className="contact-intro">
          {COMPANY_NAME} is a software company in Lahore, Pakistan. We build simple apps for
          communities, schools and small businesses.
        </p>
        <div className="contact-card">
          <h2>Our Apps</h2>
          <ul>
            {apps.map(({ to, name, text }) => (
              <li key={to}><Link to={to}>{name}</Link>: {text}</li>
            ))}
          </ul>
        </div>
        <div className="contact-card">
          <h2>Custom Work</h2>
          <p>We also make custom Android apps, websites and POS software for businesses. Message us on WhatsApp for a quote.</p>
        </div>
        <div className="contact-card">
          <h2>Contact</h2>
          <p>
            WhatsApp: <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">{SUPPORT_PHONE}</a>
            <br />
            Email: <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
          </p>
        </div>
      </div>
    </div>
  );
}
