import type { CSSProperties } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import hairImage8724 from "../../Hair Images/IMG_8724.webp";
import hairImage8725 from "../../Hair Images/IMG_8725.webp";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Sam's Cuts | Trusted Barber in Burnley" },
      {
        name: "description",
        content:
          "Meet Sam's Cuts, a trusted barber in Burnley known for sharp men's haircuts, skin fades and beard trims. Built on quality, consistency and detail.",
      },
      { property: "og:title", content: "About Sam's Cuts, Trusted Barber in Burnley" },
      {
        property: "og:description",
        content:
          "A premium barber shop in Burnley delivering precision haircuts, skin fades and grooming.",
      },
    ],
  }),
  component: AboutPage,
});

type AboutImageColumn = {
  eyebrow: string;
  title: string;
  image: string;
  imageAlt: string;
  body: string[];
  quote?: string;
  points?: Array<{
    title: string;
    description: string;
  }>;
};

const aboutImageColumns: AboutImageColumn[] = [
  {
    eyebrow: "The Shop",
    title: "Built around sharp, clean work",
    image: hairImage8724,
    imageAlt: "Fresh haircut finished at Sam's Cuts barber shop in Burnley",
    body: [
      "At Sam's Cuts, we're known for delivering high-quality men's haircuts in Burnley with precision and consistency. Whether it's a sharp skin fade or a clean trim, every cut is done with attention to detail.",
      "We've built a strong reputation as a trusted barber in Burnley by focusing on quality, professionalism, and making sure every client leaves looking their best.",
      "Our shop on Colne Road blends the heritage of traditional barbering with a modern, welcoming feel. The kind of place you'll want to come back to.",
    ],
    quote: "Good barbering should feel precise, relaxed, and unmistakably local.",
  },
  {
    eyebrow: "Our Standard",
    title: "Built on trust",
    image: hairImage8725,
    imageAlt: "Detailed barber haircut and fade work by Sam's Cuts Burnley",
    body: [
      "Clear conversation, clean finishing, and no cutting corners once the shape is there. That is the standard.",
    ],
    points: [
      { title: "Precision", description: "Every fade blended seamlessly. Every line clean." },
      { title: "Consistency", description: "The same sharp cut, every visit." },
      { title: "Respect", description: "We take time. We take pride. We take care." },
    ],
  },
];

function AboutPage() {
  return (
    <Layout>
      <section className="py-20 px-6 lg:px-10 md:py-24">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="font-display text-5xl md:text-7xl leading-[0.95] mb-6">
            <span className="title-line" style={{ "--d": "80ms" } as CSSProperties}>
              <span className="title-line-text">About Sam&apos;s Cuts</span>
            </span>
          </h1>
        </div>
      </section>

      <section className="pb-24 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="space-y-24">
            {aboutImageColumns.map((column, index) => (
              <AboutImageColumnSection key={column.title} column={column} index={index} />
            ))}
          </div>
          <div
            data-reveal
            className="mt-24 border border-gold/20 bg-card px-7 py-10 text-center shadow-soft md:px-10"
          >
            <p className="mx-auto max-w-2xl font-display text-3xl leading-[1.12] text-foreground md:text-4xl">
              Want to see more cuts?
            </p>
            <Link
              to="/gallery"
              className="lift mt-7 inline-flex rounded-full border border-gold/80 px-7 py-3.5 text-sm text-gold hover:bg-gold hover:text-background"
            >
              View gallery
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}

function AboutImageColumnSection({ column, index }: { column: AboutImageColumn; index: number }) {
  const reverse = index % 2 === 1;

  return (
    <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <figure
        data-reveal
        className={[
          "photo-depth relative min-h-[420px] overflow-hidden border border-border bg-card shadow-soft md:min-h-[560px]",
          reverse ? "lg:order-2" : "",
        ].join(" ")}
      >
        <img
          src={column.image}
          alt={column.imageAlt}
          className="reveal-zoom absolute inset-0 h-full w-full object-cover"
          loading={index === 0 ? "eager" : "lazy"}
        />
      </figure>

      <div
        data-reveal
        style={{ "--d": "120ms" } as CSSProperties}
        className={reverse ? "lg:order-1" : ""}
      >
        <h2 className="font-display text-4xl leading-[1.02] md:text-5xl">{column.title}</h2>
        <span className="rule-draw" />
        <div className="mt-7 space-y-5 text-lg leading-relaxed text-muted-foreground">
          {column.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        {column.quote ? (
          <p className="mt-8 font-display text-3xl italic leading-[1.15] text-foreground">
            {column.quote}
          </p>
        ) : null}

        {column.points ? (
          <div className="mt-8 space-y-6">
            {column.points.map((point) => (
              <div key={point.title} className="">
                <h3 className="font-display text-xl mb-1">{point.title}</h3>
                <p className="text-sm text-muted-foreground">{point.description}</p>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}
