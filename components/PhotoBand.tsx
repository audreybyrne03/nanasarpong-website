import Image from "next/image";

import { SmartLink } from "./SmartLink";

/**
 * Full-bleed photo "transition" between sections: the photo drifts with the
 * scroll (parallax) behind a short line of text.
 */
export function PhotoBand({
  src,
  alt,
  eyebrow,
  title,
  text,
  link,
  position = "50% 50%",
  height = "h-[62svh] min-h-[380px] max-h-[720px]",
  parallax = true,
}: {
  src: string;
  alt: string;
  eyebrow?: string;
  title?: string;
  /** Short supporting line under the title. */
  text?: string;
  link?: { href: string; label: string };
  position?: string;
  height?: string;
  /** Turn off the scroll drift when faces sit near the edge of the photo. */
  parallax?: boolean;
}) {
  return (
    <section aria-label={title || alt} className={`relative isolate overflow-hidden bg-ink text-paper ${height}`}>
      <Image src={src} alt={alt} fill sizes="100vw" className={`${parallax ? "parallax-img " : ""}object-cover`} style={{ objectPosition: position }} />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/25 to-ink/10" />
      {(title || eyebrow) && (
        <div className="reveal absolute inset-x-0 bottom-0 mx-auto max-w-6xl px-6 pb-10 md:px-10 md:pb-14">
          {eyebrow && <p className="eyebrow text-copper-light">{eyebrow}</p>}
          {title && <p className="mt-4 max-w-[22ch] font-serif text-4xl leading-[1.05] md:text-6xl">{title}</p>}
          {text && <p className="mt-5 max-w-[62ch] text-[0.9375rem] leading-relaxed text-paper-text/85">{text}</p>}
          {link && (
            <SmartLink href={link.href} className="btn btn-ghost-light mt-7">
              {link.label} <span aria-hidden>→</span>
            </SmartLink>
          )}
        </div>
      )}
    </section>
  );
}
