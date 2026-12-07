import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import type { AreaPage } from "@/lib/areas-data";
import { AREA_PAGES } from "@/lib/areas-data";
import type { AreaRebuild } from "@/lib/area-rebuilds";
import { GBP_MAPS_URL, GOOGLE_RATING, GOOGLE_REVIEW_COUNT } from "@/lib/site";

const PHONE_DISPLAY = "07717 772881";
const PHONE_TEL = "tel:+447717772881";

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

function Stars({ count, className = "w-4 h-4" }: { count: number; className?: string }) {
  return (
    <span className="flex gap-0.5 text-amber-500" aria-hidden="true">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className={className} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </span>
  );
}

function SectionHeading({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="font-display text-2xl sm:text-3xl font-semibold text-foreground tracking-tight">
      {children}
    </h2>
  );
}

/**
 * Job-led area page (design: "Area page template", 7 Dec 2026).
 * A: hero · B: recent work · C: the houses (optional) · D: a review from here, or the rating line ·
 * E: where I cover · F: what I do most here · G: call to action.
 */
export default function AreaRebuildPage({ area, rebuild }: { area: AreaPage; rebuild: AreaRebuild }) {
  const ownPages = (rebuild.ownPages ?? [])
    .map((slug) => AREA_PAGES.find((a) => a.slug === slug))
    .filter((a): a is AreaPage => Boolean(a));

  return (
    <div>
      {/* A · Hero */}
      <PageHero
        title={`Painter and decorator in ${area.name}`}
        subtitle={rebuild.heroLine}
        image={rebuild.heroImage.src}
        imageAlt={rebuild.heroImage.alt}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Areas", href: "/area" },
          { label: area.name },
        ]}
        canonicalPath={`/area/${area.slug}`}
      >
        <div className="mt-8 flex flex-col sm:flex-row gap-3">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-xl bg-white text-accent px-6 py-3 text-sm font-semibold shadow-lg hover:bg-white/95 transition-colors"
          >
            Get a free quote
          </Link>
          <a
            href={PHONE_TEL}
            className="inline-flex items-center justify-center rounded-xl border-2 border-white/50 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
          >
            {PHONE_DISPLAY}
          </a>
        </div>
      </PageHero>

      {/* B · Recent work */}
      <section className="py-16 sm:py-20 bg-background" aria-labelledby="area-work">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading id="area-work">{rebuild.jobsHeading}</SectionHeading>
          <div className="mt-10 space-y-14">
            {rebuild.jobs.map((job) => (
              <article key={job.title}>
                <h3 className="font-display text-xl font-semibold text-foreground">{job.title}</h3>
                <div className="mt-5 grid sm:grid-cols-2 gap-4">
                  {[job.before, job.after].map((photo) => (
                    <figure key={photo.src} className="m-0">
                      <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-black/8 bg-accent/10">
                        <Image
                          src={photo.src}
                          alt={photo.alt}
                          fill
                          sizes="(min-width: 640px) 50vw, 100vw"
                          className="object-cover"
                        />
                      </div>
                      <figcaption className="mt-2 text-sm text-muted">{photo.caption}</figcaption>
                    </figure>
                  ))}
                </div>
                <p className="mt-5 max-w-3xl text-muted leading-relaxed">{job.text}</p>
                {job.readMore && (
                  <p className="mt-3 text-sm">
                    <span className="font-semibold text-foreground">Read more: </span>
                    <Link href={job.readMore.href} className="text-accent underline underline-offset-2 hover:no-underline">
                      {job.readMore.label}
                    </Link>
                  </p>
                )}
              </article>
            ))}
          </div>
          <p className="mt-10 text-sm">
            <Link href="/gallery" className="text-accent font-semibold hover:underline">
              See more of my work in the gallery →
            </Link>
          </p>
        </div>
      </section>

      {/* C · The houses here (optional) and D · A review from here */}
      <section className="py-16 sm:py-20 bg-white border-y border-black/5" aria-label={`Houses and reviews in ${area.name}`}>
        <div className={`mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 grid gap-12 ${rebuild.houses ? "lg:grid-cols-2" : ""}`}>
          {rebuild.houses && (
            <div>
              <SectionHeading id="area-houses">The houses here</SectionHeading>
              <p className="mt-4 text-muted leading-relaxed">{rebuild.houses}</p>
            </div>
          )}
          <div>
            {rebuild.review ? (
              <>
                <SectionHeading id="area-review">A review from {area.name}</SectionHeading>
                <figure className="mt-4 m-0">
                  <blockquote className="font-display text-lg sm:text-xl leading-snug text-foreground">
                    “{rebuild.review.quote}”
                  </blockquote>
                  <figcaption className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
                    <span className="sr-only">{rebuild.review.stars} out of 5 stars.</span>
                    <Stars count={rebuild.review.stars} />
                    <span>
                      {rebuild.review.attribution}, Google review, {formatDate(rebuild.review.date)}
                    </span>
                  </figcaption>
                </figure>
              </>
            ) : (
              <>
                <SectionHeading id="area-review">Reviews</SectionHeading>
                <p className="mt-4 text-muted leading-relaxed">
                  No review names {area.name} yet. Here&apos;s what customers say across Bath and the area:
                </p>
              </>
            )}
            <a
              href={GBP_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 font-semibold text-accent hover:underline"
            >
              <Stars count={GOOGLE_RATING} />
              <span>
                {GOOGLE_RATING.toFixed(1)} from {GOOGLE_REVIEW_COUNT} Google reviews
              </span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>

      {/* E · Where I cover */}
      <section className="py-16 sm:py-20 bg-background" aria-labelledby="area-cover">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading id="area-cover">Where I cover</SectionHeading>
          <p className="mt-4 text-muted leading-relaxed max-w-3xl">{rebuild.covers}</p>
          {ownPages.length > 0 && (
            <>
              <p className="mt-6 text-sm text-muted">Nearby areas with their own page:</p>
              <ul className="mt-3 flex flex-wrap gap-2" aria-label={`Areas near ${area.name}`}>
                {ownPages.map((a) => (
                  <li key={a.slug}>
                    <Link
                      href={`/area/${a.slug}`}
                      className="inline-block rounded-lg bg-accent/10 text-accent px-4 py-2 text-sm font-medium hover:bg-accent/20 transition-colors"
                    >
                      {a.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/area"
                    className="inline-block rounded-lg border border-accent/30 px-4 py-2 text-sm font-medium text-accent hover:bg-accent hover:text-white transition-colors"
                  >
                    All areas →
                  </Link>
                </li>
              </ul>
            </>
          )}
        </div>
      </section>

      {/* F · What I do most here */}
      <section className="py-16 sm:py-20 bg-accent/10 border-y border-accent/20" aria-labelledby="area-services">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading id="area-services">What I do most here</SectionHeading>
          <ul className={`mt-8 grid gap-4 ${rebuild.services.length >= 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
            {rebuild.services.map((s) => (
              <li key={s.label}>
                <Link
                  href={s.href}
                  className="flex h-full items-center justify-between gap-3 rounded-xl bg-white border border-black/8 p-5 font-semibold text-foreground shadow-sm hover:border-accent/30 hover:text-accent transition-colors"
                >
                  <span>{s.label}</span>
                  <span aria-hidden="true" className="text-accent">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* G · Call to action */}
      <section className="py-14 sm:py-16 bg-foreground text-background">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight">
              Painting in {area.name}? Send me a photo and your postcode.
            </h2>
            <p className="mt-2 text-background/80">
              Monday to Friday, 07:30–16:30 ·{" "}
              <a href={PHONE_TEL} className="underline underline-offset-2 hover:no-underline">
                {PHONE_DISPLAY}
              </a>
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center justify-center rounded-xl bg-background text-foreground px-7 py-3.5 font-semibold hover:bg-white transition-colors"
          >
            Get a free quote
          </Link>
        </div>
      </section>
    </div>
  );
}
