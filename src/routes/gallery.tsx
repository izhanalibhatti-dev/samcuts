import type { CSSProperties } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/Layout";
import hairImage8721 from "../../Hair Images/IMG_8721.webp";
import hairImage8722 from "../../Hair Images/IMG_8722.webp";
import hairImage8723 from "../../Hair Images/IMG_8723.webp";
import hairImage8724 from "../../Hair Images/IMG_8724.webp";
import hairImage8725 from "../../Hair Images/IMG_8725.webp";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Our Work | Skin Fades & Haircuts Gallery, Sam's Cuts Burnley" },
      {
        name: "description",
        content:
          "See our recent work. Men's fade haircuts, skin fades and beard trims from Sam's Cuts barber in Burnley.",
      },
      { property: "og:title", content: "Gallery, Sam's Cuts Burnley" },
      {
        property: "og:description",
        content: "Real photos of haircuts, skin fades and beard work by Sam's Cuts, Burnley.",
      },
    ],
  }),
  component: GalleryPage,
});

const galleryImages = [
  {
    src: hairImage8724,
    alt: "Fresh men's haircut at Sam's Cuts barber shop in Burnley",
    label: "Fresh Finish",
    detail: "Clean shape, sharp finish, ready to leave the chair.",
    height: 540,
  },
  {
    src: hairImage8721,
    alt: "Clean fade haircut from Sam's Cuts barber in Burnley",
    label: "Fade Detail",
    detail: "Balanced blend with tidy edges and a natural shape.",
    height: 470,
  },
  {
    src: hairImage8722,
    alt: "Finished men's haircut by Sam's Cuts Burnley",
    label: "Client Ready",
    detail: "A cut that looks sharp in the shop and works day to day.",
    height: 560,
  },
  {
    src: hairImage8723,
    alt: "Modern men's haircut at Sam's Cuts barber shop Burnley",
    label: "Modern Cut",
    detail: "Texture, weight and finish checked from every angle.",
    height: 500,
  },
  {
    src: hairImage8725,
    alt: "Detailed haircut and fade work by Sam's Cuts Burnley",
    label: "Sharp Standard",
    detail: "The kind of detail that makes the final mirror check matter.",
    height: 430,
  },
];

function GalleryPage() {
  const [featuredImage, ...supportingImages] = galleryImages;

  return (
    <Layout>
      <section className="py-20 px-6 lg:px-10 md:py-24">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="font-display text-5xl md:text-7xl leading-[0.95] mb-6">
            <span className="title-line" style={{ "--d": "80ms" } as CSSProperties}>
              <span className="title-line-text">Recent work</span>
            </span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
            Fades, trims and beard work from the chair at Sam&apos;s Cuts in Burnley.
          </p>
        </div>
      </section>

      <section className="pb-24 px-6 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <figure
            data-reveal
            className="photo-depth group relative mb-6 min-h-[560px] overflow-hidden border border-gold/20 bg-card shadow-soft"
          >
            <img
              src={featuredImage.src}
              alt={featuredImage.alt}
              className="reveal-zoom absolute inset-0 h-full w-full object-cover"
              loading="eager"
              fetchPriority="high"
            />
            <div className="absolute inset-0 hidden bg-gradient-to-r from-background/82 via-background/35 to-transparent md:block" />
            <div className="absolute inset-0 bg-gradient-to-t from-background/75 via-transparent to-transparent" />
            <figcaption className="absolute bottom-0 left-0 max-w-2xl p-7 md:p-10">
              <h2 className=" font-display text-4xl leading-[1.02] text-foreground md:text-6xl">
                Real work from the chair.
              </h2>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground md:text-lg">
                {featuredImage.detail}
              </p>
            </figcaption>
          </figure>

          <div className="columns-1 gap-6 sm:columns-2 lg:columns-3 [column-fill:_balance]">
            {supportingImages.map((image, i) => (
              <figure
                key={image.src}
                data-reveal
                className="photo-depth group relative mb-6 break-inside-avoid overflow-hidden border border-border bg-card shadow-soft"
                style={{ height: `${image.height}px`, "--d": `${(i % 3) * 90}ms` } as CSSProperties}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  className="reveal-zoom absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-95" />
                <figcaption className="absolute bottom-0 left-0 right-0 p-6">
                  <span className="font-display text-xl text-foreground">{image.label}</span>
                  <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
                    {image.detail}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
