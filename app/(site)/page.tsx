/* eslint-disable @next/next/no-img-element --
   Homepage hero and job strip must use the same static src on
   desktop and mobile. next/image srcset was leaving the beige box. */
import type { Metadata } from "next";
import Link from "next/link";
import { CtaButtons } from "@/components/CtaButtons";
import { FaqList } from "@/components/FaqList";
import { FeaturedReview } from "@/components/FeaturedReview";
import { HoursLine } from "@/components/HoursLine";
import { JsonLd } from "@/components/JsonLd";
import { TrustChips } from "@/components/TrustChips";
import { HOME_JOB_STRIP } from "@/lib/gallery";
import { serviceJsonLd } from "@/lib/schema";
import {
  HOURS_FAQ,
  SHARE_IMAGE,
  absoluteUrl,
  CITY_GROUPS,
  cityLinksInGroup,
  PHONE_DISPLAY,
} from "@/lib/site";

const title = "Shutter Repair in Los Angeles | AAA Shutter Repair";
const description =
  "On-site shutter repair in Los Angeles and the San Fernando Valley. Staples, louvers, tilt rods, hinges, magnets, plus blinds and Somfy shades. Call 818-392-8584.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: absoluteUrl("/") },
  openGraph: {
    images: [SHARE_IMAGE],
    title,
    description,
    url: absoluteUrl("/"),
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [SHARE_IMAGE.url],
  },
};

const homeFaq = [
  {
    question: "Do you repair plantation shutters on site?",
    answer:
      "Yes. Most wood shutter repairs are finished on site in one visit. Staples, louvers, tilt rods, hinges, magnets, and side pins.",
  },
  {
    question: "Do you only work on shutters?",
    answer:
      "Shutters are the core job. We also repair blinds and shades, including Somfy and other motorized shade systems. New custom shutters, shades, and blinds are a secondary offer when repair is not enough.",
  },
  {
    question: "Which cities do you serve?",
    answer:
      "The San Fernando Valley and greater Los Angeles, including Van Nuys, Sherman Oaks, Los Angeles, Pasadena, Santa Monica, and Santa Clarita.",
  },
  {
    question: "How do I schedule?",
    answer:
      "Call or text 818-392-8584, or send the estimate form. We follow up by text to confirm and schedule.",
  },
  HOURS_FAQ,
];

export default function HomePage() {
  return (
    <>
      <link
        rel="preload"
        as="image"
        href="/images/hero-on-site-repair.webp"
        type="image/webp"
      />
      <JsonLd
        data={serviceJsonLd({
          name: "Shutter repair in Los Angeles",
          path: "/",
          description,
          serviceType: "Shutter repair",
        })}
      />

      <section className="hero">
        <figure className="hero__media">
          <img
            className="hero__photo"
            src="/images/hero-on-site-repair.webp"
            alt="On-site shutter repair of wood plantation shutters in a Los Angeles home"
            width={1168}
            height={784}
            fetchPriority="high"
            decoding="async"
          />
        </figure>
        <div className="hero__copy">
          <p className="eyebrow">San Fernando Valley · Greater Los Angeles</p>
          <h1>Shutter repair in Los Angeles</h1>
          <p className="hero__human">
            We fix broken shutters on site. Call or text now. Most jobs stay at
            the window.
          </p>
          <p className="lede">
            Staples, louvers, tilt rods, hinges, magnets, and side pins. Repair
            before replace. That is the job other companies try to turn into a
            full replacement.{" "}
            <Link href="/plantation-shutter-repair">
              Plantation shutter repair
            </Link>{" "}
            is a strong part of the work. Blinds, shades, and Somfy motors too.
          </p>
          <TrustChips />
          <CtaButtons placement="home-hero" />
          <p>
            Call or text <strong>{PHONE_DISPLAY}</strong>.
          </p>
          <HoursLine />
        </div>
      </section>

      <div className="wrap">
        <section className="trust" aria-label="Why callers book AAA">
          <div>
            <strong>Most repairs finished on site</strong>
            Shutter repair at the window, including plantation wood. Not a shop
            drop-off.
          </div>
          <div>
            <strong>Repair before replacement</strong>
            Public reviews keep saying the same thing: a tech named Alex fixed
            what others wanted to replace.
          </div>
          <div>
            <strong>Family-business roots</strong>
            Family-business roots since 2005. Valley-based, serving greater
            Los Angeles.
          </div>
        </section>

        <section className="job-strip" aria-label="Recent on-site work">
          <h2>Recent on-site work</h2>
          <div className="job-strip__grid">
            {HOME_JOB_STRIP.map((image) => (
              <figure className="job-card" key={image.src}>
                <img
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                />
                <figcaption>{image.caption}</figcaption>
              </figure>
            ))}
          </div>
          <p>
            <Link href="/gallery">See the gallery →</Link>
          </p>
        </section>

        <section>
          <h2>What we actually repair</h2>
          <p>
            If you searched shutter repair, shutter repair near me, plantation
            shutter repair, blind repair, or motorized shade repair, you are
            in the right place. This is not a generic window-treatment catalog.
          </p>
          <p>
            Most of our calls are for{" "}
            <Link href="/plantation-shutter-repair">
              plantation shutter repair in Los Angeles
            </Link>
            : staples, louvers, tilt rods and hinges on the shutters you already
            have.
          </p>
          <div className="card-grid">
            <Link href="/shutter-repair" className="card">
              <h3>Shutter repair</h3>
              <p>
                Wood shutters: staples, louvers / louvres, tilt rods, hinges,
                magnets, side pins. Most jobs stay on site.
              </p>
            </Link>
            <Link href="/plantation-shutter-repair" className="card">
              <h3>Plantation shutter repair</h3>
              <p>
                Painted or stained wood plantation panels. Staples, louvers,
                tilt rods, hinges, and magnets, repaired at the house.
              </p>
            </Link>
            <Link href="/blind-and-shade-repair" className="card">
              <h3>Blind and shade repair</h3>
              <p>
                Horizontal blinds, roller shades, and hardware, including the
                magnets and pins other shops will not touch.
              </p>
            </Link>
            <Link href="/motorized-shade-repair" className="card">
              <h3>Motorized / Somfy repair</h3>
              <p>
                Somfy and other motorized shade systems restored so the remote
                and the fabric move again.
              </p>
            </Link>
            <Link
              href="/hunter-douglas-motorized-shade-repair"
              className="card"
            >
              <h3>Hunter Douglas PowerView repair</h3>
              <p>
                PowerView programming, battery packs, remotes, and motors
                repaired on site, as an independent shop.
              </p>
            </Link>
          </div>
        </section>

        <section>
          <h2>How a repair visit works</h2>
          <ol className="steps">
            <li>
              <strong>Call or send the form.</strong> Phone is fastest if you
              want to talk now. The form is for a free estimate. We follow up
              by text.
            </li>
            <li>
              <strong>We come to the window.</strong> No storefront appointment.
              Most wood shutter repairs are finished on site in one visit.
            </li>
            <li>
              <strong>Repair first.</strong> If a panel truly cannot be saved,
              we say so. Custom shutters, shades, and blinds are secondary,
              not the opening pitch.
            </li>
          </ol>
        </section>

        <section>
          <h2>Cities we cover</h2>
          <p>
            San Fernando Valley and greater Los Angeles, listed from Sherman
            Oaks outward. Use a city page if you searched with a city name.
            Use a service page if you know the type of repair: plantation
            shutters, blinds and shades, or motorized / Somfy.
          </p>
          {CITY_GROUPS.map((group) => (
            <div key={group.id} className="city-group">
              <p className="city-group__label">{group.label}</p>
              <div className="city-grid">
                {cityLinksInGroup(group.id).map((city) => (
                  <Link key={city.href} href={city.href} className="city-card">
                    <h3>Shutter repair in {city.label}</h3>
                    <p>{city.blurb}</p>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </section>

        <section>
          <h2>What customers keep repeating</h2>
          <p className="prose-note">
            A verified Yelp review, plus paraphrased themes from other public
            reviews.
          </p>
          <FeaturedReview compact />
          <div className="review-themes">
            <article>
              <h3>Fast and on site</h3>
              <p>
                Callers mention next-day or prompt visits and repairs that
                finished in a single trip, sometimes in minutes when the part
                was on the truck.
              </p>
            </article>
            <article>
              <h3>Saved the shutters</h3>
              <p>
                The story we hear most: another company quoted a full
                replacement. Alex repaired the broken panel, matched a slat, or
                sent one piece to a manufacturer instead of replacing the room.
              </p>
            </article>
            <article>
              <h3>Respectful and clear</h3>
              <p>
                On time, careful in the house, explains the wear, and sometimes
                leaves tips so the same failure does not come back next season.
              </p>
            </article>
          </div>
          <p>
            More on the <Link href="/reviews">reviews</Link> and{" "}
            <Link href="/about">about</Link> pages.
          </p>
        </section>

        <div className="split-cta">
          <h2>Need the panel working again?</h2>
          <p>
            Call or text now for the fastest path, or request a free estimate.
            We text you to schedule. No online booking calendar.
          </p>
          <CtaButtons placement="home-bottom" />
        </div>

        <FaqList items={homeFaq} />
      </div>
    </>
  );
}
