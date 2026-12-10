import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState, type CSSProperties } from "react";
import { Layout } from "@/components/Layout";
import { SectionHeading } from "@/components/SectionHeading";
import { ConsentRequiredPanel } from "@/components/ConsentRequiredPanel";
import { PriceBoard } from "@/components/PriceBoard";
import { HoursTable } from "@/components/HoursTable";
import { COOKIE_CONSENT_EVENT, getCookieConsent } from "@/lib/cookieConsent";
import { ArrowRight, Phone, MapPin, Star } from "lucide-react";
import hairImage8721 from "../../Hair Images/IMG_8721.webp";
import hairImage8722 from "../../Hair Images/IMG_8722.webp";
import hairImage8723 from "../../Hair Images/IMG_8723.webp";
import hairImage8724 from "../../Hair Images/IMG_8724.webp";
import hairImage8725 from "../../Hair Images/IMG_8725.webp";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sam's Cuts | Best Barbers in Burnley | Men's Haircuts & Fades" },
      {
        name: "description",
        content:
          "Looking for the best barbers in Burnley? Sam's Cuts offers clean fades, sharp haircuts, beard work, walk-ins, and phone pre-bookings with a £5 charge.",
      },
      { property: "og:title", content: "Sam's Cuts | Best Barbers in Burnley" },
      {
        property: "og:description",
        content:
          "Premium men's haircuts, skin fades and beard trims in Burnley. Walk in or call to pre-book over phone for an extra £5.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://samcutsburnley.uk/" },
      {
        name: "keywords",
        content:
          "best barbers Burnley, barber in Burnley, best barber Burnley, men's haircut Burnley, skin fade Burnley, beard trim Burnley, barbers near me Burnley",
      },
    ],
    links: [{ rel: "canonical", href: "https://samcutsburnley.uk/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BarberShop",
          name: "Sam's Cuts",
          image: "https://samcutsburnley.uk/favicon.png",
          logo: "https://samcutsburnley.uk/favicon.png",
          "@id": "https://samcutsburnley.uk/#barbershop",
          url: "https://samcutsburnley.uk/",
          telephone: "+447413536353",
          priceRange: "£",
          sameAs: ["https://www.facebook.com/p/Sams-Cuts-61552116857669/"],
          address: {
            "@type": "PostalAddress",
            streetAddress: "286 Colne Rd",
            addressLocality: "Burnley",
            postalCode: "BB10 1DZ",
            addressCountry: "GB",
          },
          geo: { "@type": "GeoCoordinates", latitude: 53.7997, longitude: -2.2304 },
          areaServed: "Burnley",
          makesOffer: [
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "Skin Fade" } },
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "Normal Fade" } },
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "Beard Trim" } },
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "Shave" } },
          ],
          openingHoursSpecification: [
            {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
              opens: "09:00",
              closes: "18:00",
            },
          ],
        }),
      },
    ],
  }),
  component: HomePage,
});

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

const googleMapEmbedUrl =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2356.127547685189!2d-2.2367981233591347!3d53.80501407242583!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487b91cdb1ee6387%3A0x702784a60de6bc67!2sSam%27s%20Cuts!5e0!3m2!1sen!2suk!4v1778667628398!5m2!1sen!2suk";

const reviewLink =
  "https://search.google.com/local/writereview?placeid=ChIJh2Pusc2Re0gRZ7zmDaaEJ3A";
const directionsUrl =
  "https://www.google.com/maps/dir/?api=1&destination=Sam%27s%20Cuts%2C%20286%20Colne%20Rd%2C%20Burnley%20BB10%201DZ";

const googleReviews = [
  {
    name: "Izhan Bhatti",
    text: "Overall, a great place for a quality haircut at a good price.",
  },
  {
    name: "M. Ahmed",
    text: "Nice haircut, blended fade and perfect amount of hair cut off.",
  },
  {
    name: "J. Khan",
    text: "An expert barber in town who works with precision and attention to detail.",
  },
] as const;

function HomePage() {
  const [featured, ...otherReviews] = googleReviews;

  return (
    <Layout>
      {/* HERO */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 pb-20 pt-12 md:pt-16 lg:min-h-[calc(100svh-5rem)] lg:grid-cols-[0.95fr_1.05fr] lg:gap-16 lg:px-10 lg:py-16">
        <div>
          <h1 className="font-display text-6xl leading-[0.98] md:text-7xl lg:text-[4.9rem]">
            <span className="title-line" style={delay(100)}>
              <span className="title-line-text">Sharp fades,</span>
            </span>
            <br />
            <span className="title-line" style={delay(260)}>
              <span className="title-line-text">clean beards,</span>
            </span>
            <br />
            <span className="title-line" style={delay(420)}>
              <span className="title-line-text">on Colne Road.</span>
            </span>
          </h1>

          <p
            data-reveal
            style={delay(650)}
            className="mt-7 max-w-md text-lg leading-relaxed text-muted-foreground"
          >
            A barber in Burnley. Walk in Tuesday to Saturday, or ring ahead to book a time.
          </p>

          <div
            data-reveal
            style={delay(750)}
            className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4"
          >
            <a
              href="tel:+447413536353"
              className="lift inline-flex min-h-12 items-center gap-3 rounded-full bg-gold px-7 text-[15px] font-medium text-background shadow-gold hover:bg-gold-bright"
            >
              <Phone size={17} />
              Call 07413 536353
            </a>
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[15px] font-medium underline decoration-gold decoration-2 underline-offset-[6px] hover:text-gold"
            >
              Get directions
            </a>
          </div>
        </div>

        <figure data-reveal style={delay(250)}>
          <div className="photo-depth relative aspect-[4/5] overflow-hidden border border-gold/20 bg-card shadow-soft lg:aspect-auto lg:h-[min(640px,calc(100svh-10rem))]">
            <img
              src={hairImage8724}
              alt="Taper fade and beard shape-up at Sam's Cuts, Burnley"
              className="reveal-zoom absolute inset-0 h-full w-full object-cover"
              fetchPriority="high"
            />
          </div>
          <figcaption className="mt-3 text-sm text-muted-foreground">
            Taper fade with a beard shape-up, cut in the shop.
          </figcaption>
        </figure>
      </section>

      {/* PRICES */}
      <section id="prices" className="px-6 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
            <SectionHeading title="Prices" />
            <p data-reveal className="max-w-sm text-muted-foreground">
              Pay in the shop. Booking a set time by phone is £5 extra.
            </p>
          </div>
          <PriceBoard className="mt-10" />
          <Link
            to="/services"
            className="mt-6 inline-block text-[15px] font-medium underline decoration-gold decoration-2 underline-offset-[6px] hover:text-gold"
          >
            What each service includes
          </Link>
        </div>
      </section>

      {/* RECENT CUTS: one large, three small, and a way into the gallery */}
      <section className="px-6 pb-20 lg:px-10 lg:pb-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading title="Recent cuts" />
          <div className="mt-10 grid grid-cols-2 items-start gap-4 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)] md:grid-rows-[auto_auto] md:items-stretch lg:gap-5">
            <figure data-reveal className="col-span-2 flex flex-col md:col-span-1 md:row-span-2">
              <div className="photo-depth relative aspect-[4/5] overflow-hidden bg-card md:aspect-auto md:min-h-0 md:flex-1">
                <img
                  src={hairImage8723}
                  alt="Low taper fade with a full beard, side view"
                  loading="lazy"
                  className="reveal-zoom absolute inset-0 h-full w-full object-cover"
                />
              </div>
              <figcaption className="mt-2 text-sm text-muted-foreground">
                Taper with a full beard
              </figcaption>
            </figure>
            {[
              {
                src: hairImage8721,
                alt: "Skin fade with a textured crop, side view",
                label: "Skin fade, textured crop",
              },
              {
                src: hairImage8725,
                alt: "Back of the head with a V-shaped neckline design",
                label: "V neckline design",
              },
              {
                src: hairImage8722,
                alt: "Low fade with longer hair on top, side view",
                label: "Low fade, longer top",
              },
            ].map((cut, i) => (
              <figure
                key={cut.label}
                data-reveal
                style={delay((i + 1) * 90)}
                className="self-start"
              >
                <div className="photo-depth relative aspect-square overflow-hidden bg-card">
                  <img
                    src={cut.src}
                    alt={cut.alt}
                    loading="lazy"
                    className="reveal-zoom absolute inset-0 h-full w-full object-cover"
                  />
                </div>
                <figcaption className="mt-2 text-sm text-muted-foreground">{cut.label}</figcaption>
              </figure>
            ))}
            <Link
              to="/gallery"
              data-reveal
              style={delay(360)}
              className="group flex aspect-square flex-col justify-end self-start bg-gold/10 p-5 transition-colors hover:bg-gold/20 md:p-7"
            >
              <span className="font-display text-xl leading-tight sm:text-2xl lg:text-4xl">
                See more in the gallery
              </span>
              <ArrowRight size={22} className="nudge mt-3 text-gold group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* REVIEWS: one quote set large, two beside it */}
      <section className="border-y border-gold/15 bg-card px-6 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[1.3fr_0.7fr] lg:gap-20">
          <figure data-reveal>
            <div className="flex text-gold" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star key={index} size={22} fill="currentColor" strokeWidth={0} />
              ))}
            </div>
            <blockquote className="mt-6 font-display text-4xl leading-[1.15] md:text-[3.4rem]">
              &ldquo;{featured.text}&rdquo;
            </blockquote>
            <figcaption className="mt-6 text-muted-foreground">
              {featured.name}, on Google
            </figcaption>
          </figure>

          <div className="flex flex-col justify-between gap-12">
            <div className="space-y-10">
              {otherReviews.map((review, i) => (
                <figure key={review.name} data-reveal style={delay((i + 1) * 120)}>
                  <blockquote className="font-display text-2xl leading-snug">
                    &ldquo;{review.text}&rdquo;
                  </blockquote>
                  <figcaption className="mt-3 text-sm text-muted-foreground">
                    {review.name}
                  </figcaption>
                </figure>
              ))}
            </div>
            <div data-reveal style={delay(360)}>
              <p className="text-muted-foreground">
                Rated <span className="font-display text-2xl text-foreground">5.0</span> from 11
                Google reviews.
              </p>
              <a
                href={reviewLink}
                target="_blank"
                rel="noopener noreferrer"
                className="lift mt-4 inline-flex min-h-12 items-center gap-2.5 rounded-full border border-gold px-6 text-[15px] font-medium text-gold hover:bg-gold hover:text-background"
              >
                <Star size={16} />
                Write a review
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* LOCATION */}
      <section id="location" className="px-6 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div data-reveal>
            <SectionHeading title="286 Colne Rd, Burnley" />
            <p className="mt-1 text-muted-foreground">BB10 1DZ. No appointment needed.</p>
            <HoursTable className="mt-10" />
            <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="lift inline-flex min-h-12 items-center gap-2.5 rounded-full bg-gold px-7 text-[15px] font-medium text-background hover:bg-gold-bright"
              >
                <MapPin size={17} />
                Get directions
              </a>
              <a
                href="tel:+447413536353"
                className="text-[15px] font-medium underline decoration-gold decoration-2 underline-offset-[6px] hover:text-gold"
              >
                07413 536353
              </a>
            </div>
          </div>

          <div
            data-reveal
            style={delay(120)}
            className="relative min-h-[420px] overflow-hidden border border-gold/20 bg-background shadow-soft"
          >
            <ConsentAwareMap />
          </div>
        </div>
      </section>
    </Layout>
  );
}

function ConsentAwareMap() {
  const [canLoadMap, setCanLoadMap] = useState(false);

  useEffect(() => {
    const updateConsent = () => {
      setCanLoadMap(getCookieConsent() === "accepted");
    };

    updateConsent();
    window.addEventListener(COOKIE_CONSENT_EVENT, updateConsent);

    return () => {
      window.removeEventListener(COOKIE_CONSENT_EVENT, updateConsent);
    };
  }, []);

  if (!canLoadMap) {
    return <ConsentRequiredPanel />;
  }

  return (
    <>
      <iframe
        title="Sam's Cuts Burnley location map"
        src={googleMapEmbedUrl}
        width="100%"
        height="460"
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
        className="absolute inset-0 h-full w-full"
        style={{ border: 0 }}
      />
    </>
  );
}
