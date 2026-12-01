import Image from "@/components/AppImage";
import Link from "next/link";
import type { Category } from "@/lib/types";

/*
 * Laid out automatically, so it stays tidy however many weaves are live.
 * The old hand-sized bento left a hole in the grid whenever the count
 * changed (8 weaves in 4 columns put one tile alone on a full-width row).
 *
 * Phones: a swipeable rail of tall cards, the next one peeking in.
 * Tablet and up: equal portrait cards, 3 or 4 a row, short rows centred.
 */
export function CategoryGrid({ categories }: { categories: Category[] }) {
  return (
    <div className="-mx-6 flex snap-x snap-mandatory scroll-px-6 gap-3.5 overflow-x-auto px-6 pb-5 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:justify-center sm:gap-5 sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden">
      {categories.map((category, i) => {
        const count = category.productCount ?? 0;
        return (
          <Link
            key={category.id}
            href={`/category/${category.slug}`}
            className="group relative isolate block aspect-[3/4] w-[68vw] max-w-[300px] shrink-0 snap-start overflow-hidden rounded-joba-lg bg-line sm:w-[calc((100%-2*1.25rem)/3)] sm:max-w-none lg:w-[calc((100%-3*1.25rem)/4)]"
          >
            {category.imageUrl && (
              <Image
                src={category.imageUrl}
                alt={`${category.name} saree`}
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 68vw"
                priority={i < 2}
                style={{ objectPosition: category.imagePosition }}
                className="object-cover transition-transform duration-700 ease-joba group-hover:scale-[1.05]"
              />
            )}

            {/* Photos are busy and vary in tone, so the scrim carries the
                label contrast on its own. */}
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-linear-to-t from-[rgba(16,8,10,0.85)] via-[rgba(16,8,10,0.25)] via-40% to-transparent to-70%"
            />

            <span
              aria-hidden="true"
              className="absolute left-4 top-4 z-2 font-serif text-[13px] font-semibold tracking-[0.12em] text-white/85 [text-shadow:0_1px_8px_rgba(0,0,0,0.45)]"
            >
              {String(i + 1).padStart(2, "0")}
            </span>

            <span className="absolute inset-x-4 bottom-4 z-2 flex items-end gap-3 text-white sm:inset-x-5 sm:bottom-5">
              <span className="min-w-0 flex-1">
                <h3 className="font-serif text-[21px] font-semibold leading-tight -tracking-[0.01em] sm:text-[23px]">
                  {category.name}
                </h3>
                {category.description && (
                  <span className="mt-1.5 hidden text-[12.5px] leading-snug text-white/75 lg:line-clamp-2">
                    {category.description}
                  </span>
                )}
                <span className="mt-2 block text-[11px] font-semibold uppercase tracking-[0.14em] text-white/70">
                  {count} {count === 1 ? "design" : "designs"}
                </span>
              </span>
              <span
                aria-hidden="true"
                className="grid size-10 shrink-0 place-items-center rounded-full border border-white/40 bg-white/10 backdrop-blur-[6px] transition-colors duration-300 ease-joba group-hover:border-hibiscus group-hover:bg-hibiscus"
              >
                <svg viewBox="0 0 24 24" className="icon size-[16px] transition-transform duration-300 ease-joba group-hover:translate-x-0.5">
                  <path d="M5 12h13M13 6l6 6-6 6" />
                </svg>
              </span>
            </span>
          </Link>
        );
      })}
    </div>
  );
}
