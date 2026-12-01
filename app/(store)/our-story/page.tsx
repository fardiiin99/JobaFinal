import type { Metadata } from "next";
import Link from "next/link";
import AppImage from "@/components/AppImage";
import { Breadcrumb } from "@/components/store/Breadcrumb";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "House of Joba was started in 2022 by Samiya Rahim, a young entrepreneur with a passion for fashion. More than 2,000 customers later, every piece is still crafted with care.",
  alternates: { canonical: "/our-story" },
};

const MEDIA = "https://db.shopjoba.com/storage/v1/object/public/media/products";

/** Samiya wearing Joba. Catalogue photos, so they load as pre-sized WebP. */
const FOUNDER_PHOTOS: { src: string; alt: string }[] = [];

const STATS = [
  { value: "2022", label: "the year Samiya started House of Joba" },
  { value: "2,000+", label: "customers served across Bangladesh" },
];

const PILLARS = [
  {
    n: "01",
    title: "Chosen by Samiya",
    body: "Every design in the shop is picked by Samiya herself — and you’ll see her wearing many of them in our photos.",
  },
  {
    n: "02",
    title: "Crafted with care",
    body: "Muslin, silk and handloom cotton, finished with appliqué, kaarchupi and printed motifs, then packed with care for the person who ordered it.",
  },
  {
    n: "03",
    title: "Loved by 2,000+",
    body: "More than 2,000 customers have shopped with Joba since 2022. Every order still gets the same attention as the first one did.",
  },
];

export default function OurStoryPage() {
  return (
    <main className="mx-auto max-w-(--container-wrap) px-6 py-10">
      <Breadcrumb
        trail={[{ href: "/", label: "Home" }, { label: "Our Story" }]}
      />

      <h1 className="max-w-3xl font-serif text-[clamp(30px,4.4vw,46px)] font-semibold -tracking-[0.02em]">
        Started in 2022 by Samiya Rahim
      </h1>
      <p className="mt-5 max-w-2xl text-[16px] leading-relaxed text-ink-soft">
        House of Joba began with one young entrepreneur and a passion for
        fashion. Samiya Rahim set out to offer sarees that feel personal —
        chosen with an eye for style and made to be worn, not kept for best.
        Since 2022, more than 2,000 customers have brought a piece of Joba home.
      </p>

      <dl className="mt-12 grid gap-6 rounded-joba-lg border border-line bg-white p-8 sm:grid-cols-2">
        {STATS.map((stat) => (
          <div key={stat.label}>
            <dt className="font-serif text-3xl font-semibold text-hibiscus">
              {stat.value}
            </dt>
            <dd className="mt-1.5 text-[13.5px] leading-snug text-ink-soft">
              {stat.label}
            </dd>
          </div>
        ))}
      </dl>

      {/* Linked from the footer's "Our founder". */}
      <section id="founder" className="scroll-mt-24 pt-20">
        <h2 className="font-serif text-[clamp(24px,3vw,34px)] font-semibold -tracking-[0.02em]">
          Meet Samiya
        </h2>
        <p className="mt-4 max-w-2xl text-[15.5px] leading-relaxed text-ink-soft">
          Founder of House of Joba, and the face you’ll see most often in our
          photos. She styles and wears the pieces herself, so you can see how a
          saree drapes before it reaches you.
        </p>
        {FOUNDER_PHOTOS.length > 0 && (
          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
            {FOUNDER_PHOTOS.map((photo, i) => (
              <div
                key={photo.src}
                className={`relative aspect-[3/4] overflow-hidden rounded-joba-lg bg-line ${
                  i === 2 ? "hidden lg:block" : ""
                }`}
              >
                <AppImage
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, 50vw"
                  className="object-cover object-top"
                />
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Linked from the footer's "Crafted with care". */}
      <section id="care" className="scroll-mt-24 pt-20">
        <h2 className="font-serif text-[clamp(24px,3vw,34px)] font-semibold -tracking-[0.02em]">
          What Makes Us Different
        </h2>
        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {PILLARS.map((pillar) => (
            <article
              key={pillar.n}
              className="rounded-joba-lg border border-line bg-white p-7"
            >
              <p className="font-serif text-2xl font-semibold text-olive">
                {pillar.n}
              </p>
              <h3 className="mt-3 font-serif text-xl font-semibold">
                {pillar.title}
              </h3>
              <p className="mt-3 text-[14.5px] leading-relaxed text-ink-soft">
                {pillar.body}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="pt-20">
        <div className="rounded-joba-lg bg-ink px-8 py-14 text-white sm:px-14">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-hibiscus">
            House of Joba
          </p>
          <h2 className="mt-3.5 max-w-2xl font-serif text-[clamp(24px,3vw,34px)] font-semibold -tracking-[0.02em]">
            Every piece crafted with care.
          </h2>
          <p className="mt-5 max-w-2xl text-[15.5px] leading-relaxed text-white/75">
            From the first order in 2022 to the two-thousandth and beyond, the
            idea hasn’t changed: sarees you’ll love wearing, chosen by someone
            who loves them too.
          </p>
          <Link
            href="/new-arrivals"
            className="mt-8 inline-block rounded-full bg-hibiscus px-8 py-3.5 font-semibold text-white transition-colors duration-300 ease-joba hover:bg-maroon"
          >
            Shop the latest pieces
          </Link>
        </div>
      </section>
    </main>
  );
}
