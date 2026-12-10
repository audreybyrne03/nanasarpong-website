import Image from "next/image";
import Link from "next/link";

import { NAV_ITEMS, socialLabel } from "@/lib/site";
import type { Profile, SiteSettings } from "@/sanity/lib/types";

import { SmartLink } from "./SmartLink";

export function SiteFooter({ settings, profile, booking }: { settings: SiteSettings; profile: Profile; booking: { href: string; label: string } }) {
  const year = new Date().getFullYear();
  const links = settings.socialLinks ?? [];
  return (
    <footer className="border-t border-ink-line bg-ink text-paper-text">
      <div className="mx-auto max-w-6xl px-6 pb-10 pt-16 md:px-10">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-6">
            <Link href="/" className="flex items-center gap-5" aria-label={`${profile.name} home`}>
              <Image src="/brand/nos-mark-reversed.png" alt="" width={336} height={134} unoptimized className="h-12 w-auto md:h-14" />
              <span aria-hidden className="h-12 w-px shrink-0 bg-paper-text/25" />
              <span className="leading-tight">
                <span className="block font-serif text-[1.35rem] sm:whitespace-nowrap sm:text-[1.5rem] text-paper">
                  {profile.name}
                  {profile.credentials && <span className="ml-2 align-middle font-sans text-xs font-medium tracking-[0.12em] text-copper-light">{profile.credentials}</span>}
                </span>
                <span className="mt-1 block text-[0.6875rem] font-medium uppercase tracking-[0.22em] text-paper-text/60">Hip &amp; Knee Replacement</span>
              </span>
            </Link>
            {settings.footerNote && <p className="mt-6 max-w-[40ch] text-paper-text/75">{settings.footerNote}</p>}
            <p className="mt-6">
              <SmartLink href={booking.href} className="btn btn-copper">{booking.label} <span aria-hidden>→</span></SmartLink>
            </p>
          </div>
          <nav aria-label="Footer" className="md:col-span-3">
            <p className="eyebrow text-copper-light">Explore</p>
            <ul className="mt-4 space-y-2">
              {[...NAV_ITEMS, { href: "/appointments", label: "Appointments" }].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-paper-text/80 hover:text-paper">{item.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          {links.length > 0 && (
            <div className="md:col-span-3">
              <p className="eyebrow text-copper-light">Profiles</p>
              <ul className="mt-4 space-y-2">
                {links.map((link) => (
                  <li key={link.url}>
                    <SmartLink href={link.url} className="text-paper-text/80 hover:text-paper">{socialLabel(link)}</SmartLink>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
        {settings.medicalDisclaimer && (
          <p className="mt-14 max-w-[90ch] border-t border-ink-line pt-6 text-sm leading-relaxed text-paper-text/60">{settings.medicalDisclaimer}</p>
        )}
        <p className="mt-4 text-sm text-paper-text/50">© {year} {profile.name}{profile.credentials ? `, ${profile.credentials}` : ""}</p>
      </div>
    </footer>
  );
}
