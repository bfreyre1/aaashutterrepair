import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaButtons } from "@/components/CtaButtons";
import { FaqList } from "@/components/FaqList";
import { JobFigure } from "@/components/JobFigure";
import { TrustChips } from "@/components/TrustChips";
import { JsonLd } from "@/components/JsonLd";
import { TextLink } from "@/components/TextLink";
import { serviceJsonLd } from "@/lib/schema";
import { PHONE_DISPLAY, SHARE_IMAGE, absoluteUrl } from "@/lib/site";

const title = "Blind and Shade Repair in Los Angeles";
const description =
  "Blind repair near me in Van Nuys, Sherman Oaks, and across LA. On-site shutter and blind repair: wands, tilters, cords, slats, rollers. Call 818-392-8584.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: absoluteUrl("/blind-and-shade-repair") },
  openGraph: {
    images: [SHARE_IMAGE],
    title: `${title} | AAA Shutter Repair`,
    description,
    url: absoluteUrl("/blind-and-shade-repair"),
  },
};

const blindsChips = [
  "Fix the part, not the whole window",
  "Wands · rollers · magnets · clutches",
  "Text a photo and we text back",
] as const;

const faq = [
  {
    question: "Do you repair blinds and shades, or only replace them?",
    answer:
      "We repair them. A wand, tilter, roller, magnet, pin, cord, or clutch is usually a repair, not a new blind or shade. The aim is to keep the treatment you already have. If it is truly finished, we will say so.",
  },
  {
    question: "Do you come to my home in the Valley?",
    answer:
      "Yes. We come to houses and condos in Van Nuys, Sherman Oaks, and nearby San Fernando Valley neighborhoods. The repair is on site when the job allows.",
  },
  {
    question: "How fast can you come out?",
    answer: `Call or text ${PHONE_DISPLAY} and we will set a time to come to the house. Live help is every day from 10 AM to 7 PM, and you can text after those hours. When the part can be fixed on site, the work happens at the window instead of waiting on a new product order.`,
  },
  {
    question: "Can you repair blinds without replacing the whole window?",
    answer:
      "Often yes. Wands, tilters, slats, magnets, and lift problems are usually a repair, not a new product order.",
  },
  {
    question: "Do you repair roller shades?",
    answer:
      "Yes. Clutches, fabric that will not retract, and hardware that no longer holds are typical shade calls.",
  },
  {
    question: "What if the shade is motorized?",
    answer:
      "Use the motorized shade repair page for Somfy and other motors. We handle those as their own service.",
  },
  {
    question: "Can I text a picture first?",
    answer:
      "Yes. Text a photo of the broken wand, roller, magnet, or clutch to 818-392-8584. We look at it and text back to schedule. After-hours messages are fine. Live help is daily 10am to 7pm.",
  },
  {
    question: "Do you repair Bali blinds?",
    answer:
      "Yes. We repair Bali blinds at the window: lift cords, tilt wands and tilters, jammed or crooked lifts, and damaged slats. We are an independent repair business, not a Bali dealer. Text a photo of the headrail and the broken part and we will tell you what we see.",
  },
  {
    question: "Do you do shutter and blind repair on the same visit?",
    answer:
      "Yes. If you have wood shutters in one room and blinds in another, tell us when you call or text. We can look at both on one visit when the schedule allows.",
  },
  {
    question: "Do you only repair shutters?",
    answer:
      "No. This page is for blind and shade repair: wands, rollers, magnets, pins, cords, and clutches. The same crew also repairs wood shutters when that is the job.",
  },
];

export default function BlindAndShadeRepairPage() {
  return (
    <article className="page">
      <JsonLd
        data={serviceJsonLd({
          name: "Blind and shade repair",
          path: "/blind-and-shade-repair",
          description,
          serviceType: "Blind repair",
        })}
      />
      <Breadcrumbs
        items={[
          {
            name: "Blind and shade repair",
            path: "/blind-and-shade-repair",
          },
        ]}
      />
      <header className="page-hero">
        <p className="eyebrow">Blinds · Shades · On-site when possible</p>
        <h1>Blind and shade repair near you</h1>
        <p className="lede">
          Searching for blind repair near me? Broken wand, stuck roller, or
          blinds that won’t tilt? We do shutter and blind repair on site
          across the Valley and LA, usually without replacing the whole
          treatment. Call or text {PHONE_DISPLAY}.
        </p>
        <TrustChips items={blindsChips} />
        <CtaButtons placement="blinds-hero" />
        <p className="hours-line">
          Live help daily 10am to 7pm. After hours, text us and we reply during open hours.
        </p>
      </header>

      <JobFigure
        filename="motorized-black-roller-shade-repair.jpg"
        sizes="(max-width: 800px) 100vw, 760px"
        priority
      />

      <section>
        <h2>Blind and shade repair at the window</h2>
        <p>
          Broken wands, stuck rollers, magnets that let go, and clutches that
          will not lift. That is the work on this page. We repair horizontal
          blinds and roller shades on site across the San Fernando Valley and
          Los Angeles when the job allows. The goal is to fix the part and keep
          the treatment you already have.
        </p>
        <p>
          Repairing blinds is often simpler than people expect. A frayed lift
          cord, a tilter that slips, a bent slat, or a clutch that lets go is
          usually one part, and blind repair at the window keeps the rest of
          the treatment in place. Many Los Angeles homes have blinds in one
          room and wood shutters in the next, so we handle both on the same
          visit when that helps.
        </p>
        <p>
          The same crew also repairs wood shutters when that is what failed.
          If the window is wood shutters, start on{" "}
          <Link href="/shutter-repair">shutter repair</Link>.
        </p>
      </section>

      <section>
        <h2>What we fix</h2>
        <ul>
          <li>
            <strong>Wands and tilters.</strong> A wand that spins or slats that
            will not tilt together is usually a tilter or wand repair, not a
            new blind.
          </li>
          <li>
            <strong>Roller stuck halfway.</strong> Roller shades that retract
            halfway or will not come down are typically clutch and hardware
            work, not a new fabric order first.
          </li>
          <li>
            <strong>Magnets and pins.</strong> Magnets and side pins that no
            longer hold a shade, valance, or panel closed are a small-part
            visit.
          </li>
          <li>
            <strong>Cord or clutch on a blackout shade.</strong> A failed cord
            or clutch should not mean replacing the whole blackout treatment.
          </li>
        </ul>
        <p>
          A roman blind that will not stack is often the mechanism, and a mini
          blind that will not raise is often the cord. Headrail repair and
          replacing broken blind slats are common too, as is accordion blind
          repair when the track or the cord lets go. Bali shade repair is the
          same visit when a Bali shade will not lift. Somfy motor repair and
          Hunter Douglas shade repair are brands we repair. Motor jobs are on{" "}
          <Link href="/motorized-shade-repair">
            motorized / Somfy shade repair
          </Link>
          .
        </p>
      </section>

      <section aria-labelledby="bali-blinds-repair">
        <h2 id="bali-blinds-repair">Bali blinds repair</h2>
        <p>
          Bali blinds are common in Los Angeles homes, from horizontal and
          faux wood blinds to roller and cellular shades. When one stops
          working, the problem is usually a small part. We repair Bali blinds
          at the window. Bali shade repair is the same visit when a Bali shade
          will not lift or retract.
        </p>
        <ul>
          <li>
            <strong>Cords.</strong> Lift cords that fray, snap, or will not
            hold the blind at the height you set.
          </li>
          <li>
            <strong>Tilt.</strong> Wands and tilters that spin freely, or
            slats that will not rotate together.
          </li>
          <li>
            <strong>Lift.</strong> Blinds that jam, hang crooked, or drop on
            one side when you raise them.
          </li>
          <li>
            <strong>Slats.</strong> Bent, cracked, or warped slats that can
            often be matched or replaced without redoing the whole blind.
          </li>
        </ul>
        <p>
          If you are not sure of the brand, send a photo of the headrail and
          the broken part. We will tell you what we see before anyone drives
          out. If a part cannot be matched, we say so and talk through the
          options.
        </p>
        <p className="prose-note" role="note">
          AAA Shutter Repair is an independent repair business, not a Bali
          dealer or service center. Bali is a trademark of its respective
          owner.
        </p>
        <div className="cta-row">
          <TextLink
            placement="blinds-bali-text"
            className="btn btn-text"
            aria-label={`Text a photo of your Bali blind to ${PHONE_DISPLAY}`}
          >
            Text a photo
          </TextLink>
          <a href="/get-a-quote" className="btn btn-secondary">
            Get a free estimate
          </a>
        </div>
      </section>

      <section>
        <h2>Blind and shade repair in Van Nuys and Sherman Oaks</h2>
        <p>
          If you searched for blind repair near me from{" "}
          <Link href="/shutter-repair-van-nuys">Van Nuys</Link> or{" "}
          <Link href="/shutter-repair-sherman-oaks">Sherman Oaks</Link>, this
          is the repair. We come to the house. A wand that spins, slats that
          will not tilt, a roller stuck halfway, or a magnet that let go is
          usually the part we fix, not a reason to order a new blind.
        </p>
        <p>
          Van Nuys calls are often a ranch house or an apartment along the
          boulevard. Secondary bedrooms still have horizontal blinds. Sherman
          Oaks is a short drive south, on Ventura Boulevard and into the hills.
          Condos and guest rooms there mix roller shades with older blinds. The
          failed piece is usually a clutch, a cord, a pin, or a wand, and we
          repair it on site when the job allows.
        </p>
        <p>
          The same crew covers nearby Valley neighborhoods, including Encino,
          Studio City, Valley Village, and North Hollywood. If the window is
          wood shutters instead of a blind, start with{" "}
          <Link href="/shutter-repair-van-nuys">
            shutter repair in Van Nuys
          </Link>{" "}
          or{" "}
          <Link href="/shutter-repair-sherman-oaks">
            shutter repair in Sherman Oaks
          </Link>
          . For a blind or a shade, call or text {PHONE_DISPLAY} and we will
          set a time to come out. Live help is every day from 10 AM to 7 PM.
        </p>
      </section>

      <section>
        <h2>Los Angeles rooms we see this in</h2>
        <p>
          Valley ranch houses often have blinds in secondary bedrooms and
          shutters in the living room. Westside condos lean harder on roller
          shades. Pasadena sunrooms mix both. We serve Van Nuys, Sherman Oaks,
          Los Angeles, Pasadena, Santa Monica, and Santa Clarita. City pages
          are there if you searched with a city name. This page is for the
          type of repair: blinds and shades.
        </p>
      </section>

      <section aria-label="Recent blind and shade repairs">
        <h2>Recent repairs, paraphrased</h2>
        <p className="prose-note">
          Themes from public reviews, with no star counts and no reviewer names.
        </p>
        <div className="review-themes">
          <article>
            <h3>Next-day large blind</h3>
            <p>
              A large, older blind that other shops wanted to replace was
              repaired on a next-day visit. The treatment stayed. The failed
              part did not.
            </p>
          </article>
          <article>
            <h3>Kitchen blinds that would not close</h3>
            <p>
              Kitchen blinds stuck open were diagnosed and repaired on site
              instead of becoming a new product order.
            </p>
          </article>
          <article>
            <h3>Blackout shade cord</h3>
            <p>
              A blackout shade with a failed cord was restored so the room
              could go dark again. The work was clutch and lift hardware, not a
              new shade.
            </p>
          </article>
        </div>
      </section>

      <section className="text-photo">
        <h2>Text a photo and we text back</h2>
        <p>
          Snap the wand, the roller, the magnet, or the clutch and text it to{" "}
          {PHONE_DISPLAY}. We reply with next steps and a time to come out.
          After hours is fine. We schedule daily 10am to 7pm.
        </p>
        <div className="cta-row">
          <TextLink
            placement="blinds-photo-text"
            className="btn btn-text"
            aria-label={`Text a photo to ${PHONE_DISPLAY}`}
          >
            Text a photo
          </TextLink>
          <a href="/get-a-quote" className="btn btn-secondary">
            Get a free estimate
          </a>
        </div>
      </section>

      <FaqList items={faq} />
      <p>
        Describe the window on the{" "}
        <Link href="/get-a-quote">free estimate form</Link>. We follow up by
        text to schedule.
      </p>
    </article>
  );
}
