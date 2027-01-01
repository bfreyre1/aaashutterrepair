import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import {
  ADDRESS_DISPLAY,
  EMAIL,
  absoluteUrl,
} from "@/lib/site";

const title = "Privacy Policy";
const description =
  "How AAA Shutter Repair collects, uses, and shares information from the quote form, calls, texts, cookies, and ads. Effective January 1, 2027.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: absoluteUrl("/privacy") },
  robots: { index: true, follow: true },
};

const PHONE_POLICY = "(818) 392-8584";

export default function PrivacyPage() {
  return (
    <article className="page">
      <Breadcrumbs items={[{ name: "Privacy", path: "/privacy" }]} />
      <header className="page-hero">
        <h1>Privacy policy</h1>
        <p className="lede">
          This page explains what AAA Shutter Repair collects when you use this
          site, call, or text, and the choices you have. Effective date:
          January 1, 2027.
        </p>
      </header>

      <section>
        <h2>Who we are</h2>
        <p>
          AAA Shutter Repair, {ADDRESS_DISPLAY}. Email{" "}
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>. Phone {PHONE_POLICY}. Hours
          are daily 10 AM to 7 PM.
        </p>
      </section>

      <section>
        <h2>What we collect</h2>
        <p>
          We collect information you give us through the quote form: name,
          phone, email if you add it, city, job type, and a description of the
          work. The form does not ask for a street address or photos. We may
          ask for the street address later by text so we can schedule the
          visit. If you text photos of the job, we keep those with the request.
        </p>
        <p>
          We also collect details from calls and texts to our business
          numbers, job and scheduling details, and basic device and usage data.
          If you arrive from an ad or a tagged link, we may collect click
          identifiers such as gclid, gbraid, and wbraid, plus UTM tags, and we
          use cookies as described below.
        </p>
      </section>

      <section>
        <h2>Calls and texts</h2>
        <p>
          Our phone system is provided by Quo (formerly OpenPhone). Some calls
          are answered by an AI-assisted receptionist (Sona, provided through
          Quo). Calls may be recorded and transcribed, and texts are stored, so
          we can schedule, follow up, and keep quality.
        </p>
        <p>
          Tapping a Call or Text button on this site opens your phone or
          messaging app. We also log that the button was used, with the page
          and any click identifiers from that visit, so we can see which ads
          and pages lead to calls and texts.
        </p>
      </section>

      <section>
        <h2>Text messages</h2>
        <p>
          We text about your request, appointment, and job. Message and data
          rates may apply. Reply STOP to opt out, HELP for help. We do not send
          texts to people who have not contacted us or asked for service.
        </p>
      </section>

      <section>
        <h2>Scheduling and job records</h2>
        <p>
          We use Kickserv for job and customer records and Google Calendar for
          appointments. Quote form details, including click identifiers from
          that visit when they are present, are saved with the customer and
          job notes so we can follow up and measure which ads led to the
          request.
        </p>
      </section>

      <section>
        <h2>Advertising and analytics</h2>
        <p>
          We use Google Analytics 4 and Google Ads, plus cookies and click
          identifiers, to measure which ads and pages lead to calls and quote
          requests. Conversion events fire when someone submits the quote form
          or taps a Call or Text button.
        </p>
        <p>
          We may share a lead&apos;s click ID and basic conversion info with
          Google Ads to measure ad results. That includes click identifiers
          stored with the quote request and conversion events from form
          submits and Call or Text taps. Learn how Google uses information
          from sites that use its services:{" "}
          <a href="https://policies.google.com/technologies/partner-sites">
            How Google uses information from sites or apps that use our
            services
          </a>
          . You can manage ad personalization in{" "}
          <a href="https://adssettings.google.com/">Google Ads Settings</a>.
        </p>
      </section>

      <section>
        <h2>Cookies</h2>
        <p>
          A cookie banner asks whether to allow analytics and advertising
          cookies. If you choose Decline, those advertising and analytics
          cookies stay off. Essential site function still works, including the
          quote form, Call buttons, and Text buttons.
        </p>
        <p>
          If you Accept, we store ad click identifiers in a first-party cookie
          and in local storage for up to 90 days so a later quote request can
          still be tied to the ad that brought you here. If you Decline, or if
          your browser sends a Global Privacy Control signal, we do not write
          that cookie. We may still keep the click identifiers for the current
          visit in session storage so the quote form can include the gclid you
          arrived with.
        </p>
        <p>
          To change your choice later, use the Cookie settings link in the
          footer. That reopens the banner. You can also read this policy any
          time at <Link href="/privacy">/privacy</Link>.
        </p>
      </section>

      <section>
        <h2>How we use information</h2>
        <p>
          We use this information to respond to you, schedule the visit, do
          the work, send receipts, follow up, measure and improve ads and the
          site, and comply with law.
        </p>
      </section>

      <section>
        <h2>Sharing</h2>
        <p>
          We share information only with service providers that help us run
          the business, including Quo, Kickserv, Google, and Vercel hosting,
          and when required by law. We do not sell your personal information.
        </p>
      </section>

      <section>
        <h2>Retention</h2>
        <p>
          We keep records as long as needed for the job, follow-up, warranty
          questions, tax, and legal needs.
        </p>
      </section>

      <section>
        <h2>Your choices</h2>
        <p>
          Contact us to access, correct, or delete your information. We will
          respond within a reasonable time. Opt out of texts with STOP. Use
          Cookie settings in the footer to change analytics and advertising
          cookies.
        </p>
      </section>

      <section>
        <h2>Do Not Track and Global Privacy Control</h2>
        <p>
          Our site treats a Global Privacy Control signal as a choice to
          decline advertising and analytics cookies. Browsers&apos; Do Not
          Track signals are not standardized, so we rely on Global Privacy
          Control and the cookie banner.
        </p>
      </section>

      <section>
        <h2>Security</h2>
        <p>
          We use reasonable measures to protect the information we hold. No
          website or phone system can promise that every transmission is free
          of risk.
        </p>
      </section>

      <section>
        <h2>Children</h2>
        <p>This site is not directed to children under 13.</p>
      </section>

      <section>
        <h2>Changes</h2>
        <p>
          We will post updates here with a new effective date.
        </p>
      </section>

      <section>
        <h2>Contact</h2>
        <p>
          Email <a href={`mailto:${EMAIL}`}>{EMAIL}</a>, call {PHONE_POLICY}, or
          write to AAA Shutter Repair, {ADDRESS_DISPLAY}.
        </p>
      </section>
    </article>
  );
}
