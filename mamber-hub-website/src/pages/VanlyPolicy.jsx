import React from "react";
import PageTopBar from "./PageTopBar";
import { COMPANY_NAME, SUPPORT_EMAIL, SUPPORT_PHONE, WHATSAPP_URL } from "../links";

// Privacy policy and account-deletion page of the VANLY Android app (Google Play links to these).

const privacy = [
  {
    title: "1. About This Policy",
    body: (
      <p>
        This policy explains how VANLY ("the app"), the vehicle and pick &amp; drop manager made by{" "}
        {COMPANY_NAME}, handles information. It applies to the VANLY Android app.
      </p>
    ),
  },
  {
    title: "2. Information You Enter",
    body: (
      <>
        <p>You enter and control all of the app's records, for example:</p>
        <ul>
          <li>Your account: your name, mobile number and a password (only a protected hash of the password is kept).</li>
          <li>Passengers: names, mobile numbers, pick-up and drop addresses, monthly fees and photos you choose.</li>
          <li>Fees received, fuel, expenses, maintenance, trips, receipts you add and your vehicle details.</li>
        </ul>
      </>
    ),
  },
  {
    title: "3. Where Your Data Is Stored",
    body: (
      <p>
        All of these records are stored only on your own phone. The app has no server of ours and does
        not send your passengers, payments or other records to us, so we cannot see them. Data leaves
        the phone only when you choose to make a backup file, export a PDF report, or share a message
        on WhatsApp yourself. If Android backup is on, your phone may also save the app's data in your
        own Google account.
      </p>
    ),
  },
  {
    title: "4. Ads (Google AdMob)",
    body: (
      <>
        <p>
          VANLY is free and shows ads from Google AdMob. To show and measure ads, Google may collect
          device information such as the advertising ID, IP address, approximate location, app activity
          with ads and crash information. Google handles this under its own policy:{" "}
          <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noreferrer">
            How Google uses information from sites or apps that use its services
          </a>.
        </p>
        <p>
          Users in the European Economic Area, the UK and Switzerland are asked for consent before
          personalised ads are shown, and can change this choice in the app. You can also reset or
          delete your advertising ID in your phone's Settings → Google → Ads.
        </p>
      </>
    ),
  },
  {
    title: "5. VANLY Premium (Google Play)",
    body: (
      <p>
        VANLY Premium removes the ads. It is a subscription paid through Google Play Billing. Google Play
        processes the payment; the app does not receive or store card or bank details. The app only asks
        Google Play whether your subscription is active.
      </p>
    ),
  },
  {
    title: "6. Phone Features the App Uses",
    body: (
      <ul>
        <li>Photo picker: only the photos you pick for a passenger or a receipt are copied into the app.</li>
        <li>Phone and WhatsApp: open only when you tap Call or WhatsApp Reminder.</li>
        <li>Internet: used for ads and Google Play; your records work offline.</li>
      </ul>
    ),
  },
  {
    title: "7. Sharing",
    body: (
      <p>
        We do not sell or share your records. Apart from the ad and payment information described above,
        which Google handles, no information is shared with anyone.
      </p>
    ),
  },
  {
    title: "8. Deleting Your Account and Data",
    body: (
      <p>
        Open VANLY → More → Settings → Delete account and all data. This erases your account, passengers,
        payments, expenses, photos and every other record from the phone at once. Uninstalling the app
        also removes all of its data. See <a href="/vanly/delete-account">Delete your VANLY account</a>.
      </p>
    ),
  },
  {
    title: "9. Children",
    body: (
      <p>
        VANLY is a business tool for adults who run pick &amp; drop vans and is not directed at children.
        Passenger records may be about students; they are entered by the van owner and stay on the
        owner's phone.
      </p>
    ),
  },
  {
    title: "10. Changes to This Policy",
    body: (
      <p>
        We may update this policy from time to time. The latest version is always on this page with its
        updated date.
      </p>
    ),
  },
];

const deletion = [
  {
    title: "Delete inside the app",
    body: (
      <ol>
        <li>Open VANLY and log in.</li>
        <li>Tap <b>More</b>, then <b>Settings</b>.</li>
        <li>Tap <b>Delete account and all data</b> and confirm.</li>
      </ol>
    ),
  },
  {
    title: "What is deleted",
    body: (
      <p>
        Your account (name, mobile number and password) and all records on the phone: passengers, photos,
        fees, fuel, expenses, maintenance, trips and receipts. Deletion is immediate and cannot be undone.
        We keep no copy, because the app stores everything only on your phone. Backup files you saved
        yourself are not touched; delete them where you saved them.
      </p>
    ),
  },
  {
    title: "Can't open the app?",
    body: (
      <p>
        Uninstalling VANLY removes the account and all of its data from the phone. To stop VANLY Premium,
        cancel it in Google Play → Payments &amp; subscriptions. For help, contact us below.
      </p>
    ),
  },
];

export default function VanlyPolicy({ kind = "privacy" }) {
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [kind]);
  const isDelete = kind === "delete";
  const sections = isDelete ? deletion : privacy;

  return (
    <div className="contact-page">
      <PageTopBar />
      <div className="contact-container">
        <p className="eyebrow">VANLY · VEHICLE &amp; PICK &amp; DROP MANAGER</p>
        {isDelete ? <h1>Delete Your <span>Account</span></h1> : <h1>Privacy <span>Policy</span></h1>}
        <p className="contact-intro">
          {isDelete
            ? "How to delete your VANLY account and all of its data."
            : "Your records stay on your phone. This policy explains what the app keeps and what Google handles for ads and payments."}
        </p>

        {sections.map(({ title, body }) => (
          <div className="contact-card" key={title}>
            <h2>{title}</h2>
            {body}
          </div>
        ))}

        <div className="contact-card">
          <h2>{isDelete ? "Contact Us" : "11. Contact Us"}</h2>
          <p>Questions? Contact {COMPANY_NAME}:</p>
          <p>
            Email: <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
            <br />
            WhatsApp: <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">{SUPPORT_PHONE}</a>
          </p>
        </div>

        <p className="contact-intro">Last updated: 20 December 2026</p>
      </div>
    </div>
  );
}
