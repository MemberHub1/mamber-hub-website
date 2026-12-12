import React from "react";
import PageTopBar from "./PageTopBar";

function TermsConditions() {
  return (
    <div className="contact-page">
      <PageTopBar />
      <div className="contact-container">
        <p className="eyebrow">MAMBER HUB</p>

        <h1>Terms & <span>Conditions</span></h1>

        <p className="contact-intro">
          Please read these Terms & Conditions carefully before using
          Mamber Hub.
        </p>

        <div className="contact-card">
          <h2>1. Acceptance of Terms</h2>
          <p>
            By using Mamber Hub, you agree to follow these Terms &
            Conditions. If you do not agree with these terms, please
            do not use the service.
          </p>
        </div>

        <div className="contact-card">
          <h2>2. Account Responsibility</h2>
          <p>
            Users are responsible for providing accurate information,
            verifying their email address and keeping their account
            information secure. Each person should use only one account.
          </p>
        </div>

        <div className="contact-card">
          <h2>3. Paid Groups &amp; Payments</h2>
          <ul>
            <li>Creating an account is free. Videos in Mamber Hub are inside paid groups. Each group is run by a group admin and has its own monthly fee.</li>
            <li>A group can have a Basic plan (with ads) and a Premium plan (no ads). You join and pay in the app through Google Play. Google Play renews the plan automatically every month until you cancel.</li>
            <li>You can cancel at any time in Google Play (Play Store &rarr; Payments &amp; subscriptions). After cancelling, the group stays open for you until the end of the month you have paid for. Refunds follow Google Play's refund policy.</li>
            <li>Moving from Basic to Premium in a group: Google Play takes the unused days of your Basic plan off the Premium price.</li>
            <li>A new group price is only for new members. If you already pay, you keep your price.</li>
            <li>If a group is closed, you keep the days you have already paid for and your renewal is switched off.</li>
            <li>Mamber Hub's own Basic and Premium plans (and plans paid before November 2026 with EasyPaisa or JazzCash) stay active until their end date; they are no longer sold.</li>
            <li>For any payment issue, contact us using the details below.</li>
          </ul>
        </div>

        <div className="contact-card">
          <h2>4. Ads</h2>
          <p>
            Members on a group's Basic plan, and people without a plan, may
            see ads provided by Google AdMob. Members on a group's Premium plan
            and group admins do not see ads. See our Privacy Policy for details.
          </p>
        </div>

        <div className="contact-card">
          <h2>5. Videos, Sharing and Privacy in Groups</h2>
          <ul>
            <li>Group videos are for members' personal viewing only. Copying, recording, downloading, re-uploading or sending them outside the app is not allowed. Screenshots and screen recording are blocked while a group video plays.</li>
            <li>The share button sends only a short clip (up to 30 seconds) with the Mamber Hub mark and the group's link, never the full video.</li>
            <li>Members never see other members' names, phone numbers or email addresses. In comments only your first name is shown. Only the group admin and Mamber Hub can see a group's member list.</li>
          </ul>
        </div>

        <div className="contact-card">
          <h2>6. Comments, Reports and Blocking</h2>
          <ul>
            <li>Members can react to and comment on group videos. Be respectful: no abuse, hate, spam or anything against Islam or the law of Pakistan.</li>
            <li>You can report any video or comment. A video or comment with several reports is hidden until it is checked.</li>
            <li>You can block any person, so their comments are hidden for you. A group admin can block a person from commenting and reacting in the group, and can close comments on a video.</li>
            <li>Mamber Hub can remove any comment, video or account that breaks these rules.</li>
          </ul>
        </div>

        <div className="contact-card">
          <h2>7. Group Admins</h2>
          <ul>
            <li>Groups are made by Mamber Hub for people who ask support. A group admin must accept the group admin terms in the app before uploading.</li>
            <li>Upload only your own content. Nothing against Islam, the law of Pakistan, Google Play rules or anyone's copyright. You are fully responsible for your videos and for any complaint about them.</li>
            <li>A new admin's first videos are checked by Mamber Hub before members see them. Mamber Hub can watch, review, hide or remove any video, comment or group at any time, and any video can be sent for review again.</li>
            <li>Earnings: from each member's monthly payment, Google Play keeps its share and Mamber Hub keeps a fixed Platform &amp; Storage fee. For a Premium member the admin earns the same as for a Basic member; the extra is Mamber Hub's. The rest is the admin's earning, shown in the app and sent to the admin's account. Payments refunded by Google are taken off.</li>
            <li>Storage: a group starts with 20 GB and gets 10 GB more for each paying member, up to 500 GB. When storage is full, new uploads stop. If it stays full for 15 days, the oldest videos are removed until the group fits again.</li>
            <li>Breaking these terms can close a group and stop its earnings.</li>
          </ul>
        </div>

        <div className="contact-card">
          <h2>8. Copyright Complaints</h2>
          <p>
            If you believe a video in Mamber Hub uses your work without
            permission, email us with the group name, the video title and
            proof that the work is yours. We will check it and remove the
            video if the complaint is valid.
          </p>
        </div>

        <div className="contact-card">
          <h2>9. Acceptable Use</h2>
          <p>
            Users must not misuse the platform, attempt unauthorized
            access, or use Mamber Hub for unlawful activities.
          </p>
        </div>

        <div className="contact-card">
          <h2>10. Account Deletion</h2>
          <p>
            You can delete your account at any time from the app
            (Profile &rarr; Delete my account) or by contacting us.
          </p>
        </div>

        <div className="contact-card">
          <h2>11. Service Changes</h2>
          <p>
            Mamber Hub may update, improve or modify features and
            services from time to time.
          </p>
        </div>

        <div className="contact-card">
          <h2>12. Contact</h2>
          <p>
            For questions about these Terms & Conditions, contact us at:
          </p>

          <a href="mailto:supportmemberhub@gmail.com">
            supportmemberhub@gmail.com
          </a>
          <p>WhatsApp: +92 318 7630194</p>
        </div>

        <p className="contact-intro">
          Last updated: 12 December 2026
        </p>
      </div>
    </div>
  );
}

export default TermsConditions;