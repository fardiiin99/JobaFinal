import Image from "next/image";
import { taka } from "@/lib/money";

/**
 * Scrolling marquee above the header.
 *
 * The free-delivery line is driven by the real threshold rather than
 * hardcoded, so it always matches what the cart charges.
 */
export function AnnouncementBar({ threshold }: { threshold: number }) {
  const messages = [
    `Free delivery across Bangladesh on orders over ${taka(threshold)}`,
    "New in — Bonolota Tangail muslin",
    "Handwoven in Narayanganj since 1994",
  ];

  // Each half of the track repeats the messages twice so a single half
  // is always wider than the viewport — otherwise wide screens see a
  // blank gap before the loop wraps.
  const run = (copy: number) =>
    [0, 1].flatMap((pass) =>
      messages.map((message) => (
        <span
          key={`${copy}-${pass}-${message}`}
          aria-hidden={pass === 1 || undefined}
          className="flex shrink-0 items-center gap-6 pr-6 sm:gap-8 sm:pr-8"
        >
          <span>{message}</span>
          <Image
            src="/images/hibiscus.svg"
            alt=""
            width={18}
            height={18}
            unoptimized
            className="block size-4 animate-[spin_14s_linear_infinite] motion-reduce:animate-none sm:size-[18px]"
          />
        </span>
      )),
    );

  return (
    <div className="bg-ink text-cream">
      <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_5%,#000_95%,transparent)]">
        <div className="flex h-9 w-max animate-marquee items-center whitespace-nowrap text-[10.5px] font-medium uppercase tracking-[0.2em] hover:[animation-play-state:paused] sm:text-[11.5px]">
          {/* Rendered twice so the -50% translation loops seamlessly.
              Only the first copy is exposed to assistive tech. */}
          <div className="flex items-center">{run(0)}</div>
          <div className="flex items-center" aria-hidden="true">
            {run(1)}
          </div>
        </div>
      </div>
    </div>
  );
}
