import React from "react";
import { Link } from "react-router-dom";
import PageTopBar from "./PageTopBar";
import { SUPPORT_EMAIL, SUPPORT_PHONE, WHATSAPP_URL } from "../links";

const sections = [
  {
    title: "1. Who We Are",
    body: (
      <p>
        Mamber Hub ("we", "us", "our") is an Android app for paid video groups, made by
        Mamber Digital Solutions in Lahore, Pakistan. Group admins (teachers, academies and
        creators) run a group, and members join it with a monthly plan to watch its videos.
        This policy applies to the Mamber Hub app and to this website. Our other apps have
        their own privacy policies.
      </p>
    ),
  },
  {
    title: "2. Information We Collect",
    body: (
      <>
        <p><strong>Information you give us:</strong></p>
        <ul>
          <li>Account details: name, email address, WhatsApp number and password (passwords are stored in encrypted form by our login provider; we never see them). If you sign in with Google, we receive your name, email address and profile picture from your Google account.</li>
          <li>Profile details: a profile photo, if you add one, and your email verification status.</li>
          <li>Group activity: the groups you join, the videos you open, your reactions, comments and reports, and the people you block.</li>
          <li>Plan and purchase records: group plans are monthly subscriptions bought through Google Play. Google Play handles the payment; we receive the purchase details from Google (plan, order number, purchase token, renewal and expiry dates, and whether the plan is active, cancelled or refunded). We never receive or store your card, bank or wallet details for these payments.</li>
          <li>Older records: accounts made before December 2026 may also have a referral code and records of plans paid by EasyPaisa or JazzCash (amount, date, status and the payment reference or screenshot you sent). Referral codes are no longer used.</li>
          <li>Messages, feedback and problem reports you send to our support team.</li>
        </ul>
        <p><strong>More, if you are a group admin:</strong></p>
        <ul>
          <li>Your group's name, picture, description and prices, and the videos and thumbnails you upload.</li>
          <li>The EasyPaisa, JazzCash or bank account you give us to receive your earnings, and records of your earnings and payouts.</li>
        </ul>
        <p><strong>Information collected automatically:</strong></p>
        <ul>
          <li>A device notification token, so we can send you app notifications.</li>
          <li>Basic technical and security data such as sign-in times and failed sign-in attempts, used to protect your account.</li>
          <li>Advertising data (people who see ads only): our ads partner Google AdMob collects your device's advertising ID, approximate location based on your IP address, how you interact with ads, and diagnostic information about ad performance.</li>
          <li>On this website: if ads from Google AdSense are shown, Google and its partners use cookies and your IP address to choose and measure them (see section 5).</li>
          <li>On this website: Google Tag Manager may use cookies to measure visits. Messages you type in the website chat are processed by an AI service on Cloudflare to answer you. Please don't write passwords or payment details there.</li>
        </ul>
        <p>We do not collect your precise (GPS) location, contacts or browsing history, and we only access photos, videos or files that you choose to upload.</p>
      </>
    ),
  },
  {
    title: "3. How We Use Information",
    body: (
      <ul>
        <li>To create and manage your account, and to verify your email address.</li>
        <li>To check your Google Play purchase with Google, open the group you paid for and keep your plan up to date.</li>
        <li>To show group videos, reactions and comments, and to count views.</li>
        <li>To calculate group admins' earnings and send their payouts.</li>
        <li>To review videos, comments and reports, and to remove content that breaks our rules.</li>
        <li>To show ads to members on a group's Basic plan and to people without a plan. Members on a group's Premium plan do not see ads in that group.</li>
        <li>To send important notifications about your account, plan, groups and new videos.</li>
        <li>To keep the app secure, for example by temporarily locking sign-in after repeated wrong passwords.</li>
        <li>To answer your support requests.</li>
      </ul>
    ),
  },
  {
    title: "4. Who Can See Your Information",
    body: (
      <>
        <p>We do not sell your personal information. It is seen only by:</p>
        <ul>
          <li>Other members: they never see that you are in a group, or your phone number or email address. If you comment, they see your first name and the comment.</li>
          <li>The admin of a group you join: your name, your plan, and your join and renewal dates. Your phone number and email address are not shown to them.</li>
          <li>The Mamber Hub team: your account, contact, plan and payment records, and all group videos and comments, to run the app, give support and check reports.</li>
          <li>Service providers that run the app for us: Google Firebase (sign-in, database and notifications), Google Play (subscription payments) and Cloudflare (website hosting, file and video storage, and group and plan records). They process data only on our instructions.</li>
          <li>Google AdMob, which shows ads in the app and receives the advertising data described above. Google uses this data as described in{" "}
            <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noreferrer">How Google uses information from apps that use its services</a>.</li>
          <li>Authorities, when required by law or to protect the rights and safety of our users.</li>
        </ul>
      </>
    ),
  },
  {
    title: "5. Ads and Your Choices",
    body: (
      <>
        <p>
          Members on a group's Basic plan, and people without a plan, may see banner and
          full-screen ads from Google AdMob. A group's Premium plan has no ads.
        </p>
        <ul>
          <li>You can reset or delete your advertising ID, or opt out of personalized ads, in your phone's settings (Settings &rarr; Google &rarr; Ads, or Settings &rarr; Privacy &rarr; Ads).</li>
          <li>You can move to a group's Premium plan at any time to remove ads.</li>
        </ul>
        <p><strong>Ads on this website:</strong> we may show ads from Google AdSense on the guide pages of this website.</p>
        <ul>
          <li>Third-party vendors, including Google, use cookies to serve ads based on your earlier visits to this website or other websites.</li>
          <li>Google's advertising cookies let Google and its partners serve ads to you based on your visits to this site and other sites on the internet.</li>
          <li>You can turn off personalized ads in Google's{" "}
            <a href="https://adssettings.google.com" target="_blank" rel="noreferrer">Ads Settings</a>, or opt out of other vendors' personalized ads at{" "}
            <a href="https://www.aboutads.info/choices/" target="_blank" rel="noreferrer">aboutads.info</a>.</li>
          <li>Google explains how it uses this data in{" "}
            <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noreferrer">How Google uses information from sites or apps that use its services</a>.</li>
        </ul>
      </>
    ),
  },
  {
    title: "6. Data Security",
    body: (
      <p>
        Data is sent over encrypted connections (HTTPS) and stored with
        access rules so that members can only see what they are allowed to
        see. Sign-in is protected against repeated password guessing. No
        system is 100% secure, but we work to protect your information.
      </p>
    ),
  },
  {
    title: "7. Data Retention",
    body: (
      <p>
        We keep your information while your account is active. When you
        delete your account in the app, your account, profile, support messages and
        older plan records are removed right away. Records inside paid groups (your group plan
        records, reactions and comments) are not removed by that step: ask us by
        email or WhatsApp and we will delete them within 30 days, except payment and
        earnings records we must keep by law or to resolve disputes.
      </p>
    ),
  },
  {
    title: "8. Your Choices and Account Deletion",
    body: (
      <p>
        You can view and update your profile inside the app, and cancel a group plan at any
        time in Google Play. Deleting your account does not cancel a group plan, so cancel
        it in Google Play first. You can delete
        your account at any time from the app (Profile &rarr; Delete my
        account), through an admin, or by contacting us, as explained on our{" "}
        <Link to="/delete-account">Delete Account</Link> page.
      </p>
    ),
  },
  {
    title: "9. Children",
    body: (
      <p>
        Mamber Hub is not intended for children under 13. We do not knowingly
        collect information from children under 13. If you believe a child
        has given us information, contact us and we will delete it.
      </p>
    ),
  },
  {
    title: "10. Changes to This Policy",
    body: (
      <p>
        We may update this policy from time to time. The latest version will
        always be available on this page with its updated date.
      </p>
    ),
  },
];

function PrivacyPolicy() {
  return (
    <div className="contact-page">
      <PageTopBar />
      <div className="contact-container">
        <p className="eyebrow">MAMBER HUB</p>

        <h1>Privacy <span>Policy</span></h1>

        <p className="contact-intro">
          Your privacy is important to us. This Privacy Policy explains what
          information Mamber Hub collects, how we use it, and the choices you
          have.
        </p>

        {sections.map(({ title, body }) => (
          <div className="contact-card" key={title}>
            <h2>{title}</h2>
            {body}
          </div>
        ))}

        <div className="contact-card">
          <h2>11. Contact Us</h2>
          <p>If you have questions about this Privacy Policy, contact us:</p>
          <p>
            Email: <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
            <br />
            WhatsApp: <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">{SUPPORT_PHONE}</a>
          </p>
        </div>

        <p className="contact-intro">Last updated: 1 January 2027</p>
      </div>
    </div>
  );
}

export default PrivacyPolicy;
