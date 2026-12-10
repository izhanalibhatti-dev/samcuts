import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import type { CSSProperties } from "react";
import { PriceBoard } from "@/components/PriceBoard";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Barber Services in Burnley | Skin Fades, Haircuts & Beard Trims, Sam's Cuts" },
      {
        name: "description",
        content:
          "Skin fades, normal fades, beard work, shaves, colouring, threading and facials in Burnley. Sharp, consistent barber services at Sam's Cuts on Colne Rd.",
      },
      { property: "og:title", content: "Barber Services in Burnley, Sam's Cuts" },
      {
        property: "og:description",
        content:
          "Skin fades, normal fades, beard work, shaves, colouring, threading and facials. Premium barber services in Burnley.",
      },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <Layout>
      <section className="py-20 px-6 lg:px-10 md:py-24">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="font-display text-5xl md:text-7xl leading-[0.95] mb-6">
            <span className="title-line" style={{ "--d": "80ms" } as CSSProperties}>
              <span className="title-line-text">Services &amp; prices</span>
            </span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
            Barber services at Sam&apos;s Cuts on Colne Road, Burnley. Walk in, or call ahead to
            book a time for £5 extra.
          </p>
        </div>
      </section>

      <section className="pb-20 px-6 lg:px-10">
        <PriceBoard showNotes className="mx-auto max-w-5xl" />

        <div
          data-reveal
          className="mx-auto mt-10 max-w-5xl md:flex md:items-center md:justify-between md:gap-10"
        >
          <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
            Prices are a guide and can vary with length and style. Booking a time over the phone
            adds £5. Walk-ins pay the listed price.
          </p>
          <a
            href="tel:+447413536353"
            className="lift mt-6 inline-flex shrink-0 items-center gap-3 rounded-full bg-gold min-h-12 px-7 text-[15px] font-medium text-background hover:bg-gold-bright md:mt-0"
          >
            Call 07413 536353
          </a>
        </div>
      </section>
    </Layout>
  );
}
