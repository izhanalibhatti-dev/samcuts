import type { CSSProperties } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import { HoursTable } from "@/components/HoursTable";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Sam's Cuts | Barber in Burnley, Walk in today" },
      {
        name: "description",
        content:
          "Get in touch with Sam's Cuts, your local barber in Burnley. Walk-ins welcome and bookings taken over phone on 07413 536353.",
      },
      { property: "og:title", content: "Contact Sam's Cuts, Barber in Burnley" },
      {
        property: "og:description",
        content:
          "Phone, Facebook, address and opening times for Sam's Cuts barber on Colne Rd, Burnley.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <Layout>
      <section className="py-20 px-6 lg:px-10 md:py-24">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="font-display text-5xl md:text-7xl leading-[0.95] mb-6">
            <span className="title-line" style={{ "--d": "80ms" } as CSSProperties}>
              <span className="title-line-text">Get in touch</span>
            </span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
            Walk in any time we&apos;re open, or call to book a set time (£5 extra) or check how
            busy it is.
          </p>
        </div>
      </section>

      <section className="pb-24 px-6 lg:px-10">
        <div className="mx-auto max-w-5xl">
          <a
            href="tel:+447413536353"
            data-reveal
            className="group block bg-card px-8 py-12 text-center shadow-soft transition-colors hover:bg-gold/10 md:py-16"
          >
            <span className="text-muted-foreground">Call the shop</span>
            <span className="mt-3 block font-display text-5xl text-foreground transition-colors group-hover:text-gold md:text-7xl">
              07413 536353
            </span>
          </a>

          <div className="mt-16 grid gap-12 md:grid-cols-3 md:gap-10">
            <div data-reveal>
              <h2 className="font-display text-2xl">Address</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                286 Colne Rd
                <br />
                Burnley BB10 1DZ
              </p>
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=Sam%27s%20Cuts%2C%20286%20Colne%20Rd%2C%20Burnley%20BB10%201DZ"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block font-medium underline decoration-gold decoration-2 underline-offset-[6px] hover:text-gold"
              >
                Get directions
              </a>
            </div>

            <div data-reveal style={{ "--d": "100ms" } as CSSProperties}>
              <h2 className="font-display text-2xl">Hours</h2>
              <HoursTable className="mt-3" />
            </div>

            <div data-reveal style={{ "--d": "200ms" } as CSSProperties}>
              <h2 className="font-display text-2xl">Facebook</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">Shop posts and updates.</p>
              <a
                href="https://www.facebook.com/p/Sams-Cuts-61552116857669/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block font-medium underline decoration-gold decoration-2 underline-offset-[6px] hover:text-gold"
              >
                Sam&apos;s Cuts on Facebook
              </a>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
