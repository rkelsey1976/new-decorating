"use client";

/**
 * QuoteForm — step-by-step quote request, built to match the SEO Kings quote pop-up
 * (seo-kings/src/components/ui/QuotePopup.astro): dark header with progress bar, icon tiles for
 * "what needs doing", chips for the quick answers, one question per step, and a "what happens now"
 * screen once it's sent.
 *
 * It still posts to the Netlify form "contact" with the same field names as before (name, email,
 * phone, location, work-type, message), so the inbox and any notifications keep working. The new
 * answers (property, timing, reply_by, page) are extra fields, listed in public/__forms.html so
 * Netlify keeps them.
 *
 * On localhost it posts to /api/contact, which only answers OK, so nothing reaches the inbox.
 */

import { useRef, useState, type FormEvent } from "react";
import { trackEvent } from "@/lib/analytics";

const FORM_NAME = "contact";
const TOTAL = 4;

type Job = { id: string; label: string; sub: string; icon: React.ReactNode };

const JOBS: Job[] = [
  {
    id: "Interior painting",
    label: "Interior painting",
    sub: "Walls, ceilings, woodwork",
    icon: (
      <>
        <rect x="3" y="3" width="14" height="6" rx="1.5" />
        <path d="M17 6h2.5a1 1 0 0 1 1 1v3.5a1 1 0 0 1-1 1H12v2.5" />
        <rect x="10.5" y="14" width="3" height="7" rx="1" />
      </>
    ),
  },
  {
    id: "Exterior painting",
    label: "Exterior painting",
    sub: "Render, windows, doors, railings",
    icon: (
      <>
        <path d="M3 11l9-7 9 7" />
        <path d="M5 9.5V20h14V9.5" />
        <path d="M10 20v-5.5h4V20" />
      </>
    ),
  },
  {
    id: "Wallpaper / feature wall",
    label: "Wallpaper",
    sub: "Feature walls and full rooms",
    icon: (
      <>
        <rect x="4" y="3" width="16" height="18" rx="1.5" />
        <path d="M4 9h16M4 15h16M10 3v6M14 9v6M10 15v6" />
      </>
    ),
  },
  {
    id: "Preparation & repair",
    label: "Prep and repair",
    sub: "Filling, cracks, making good",
    icon: (
      <>
        <path d="M13.5 3.5l7 7-7.5 2.5-2-2z" />
        <path d="M11 11l-6.6 6.6a1.9 1.9 0 0 0 2.7 2.7L13.7 13.7" />
      </>
    ),
  },
  {
    id: "Dustless sanding",
    label: "Dustless sanding",
    sub: "Floors and woodwork, no mess",
    icon: (
      <>
        <rect x="4" y="9" width="16" height="7" rx="2" />
        <path d="M8 9V6.5A2.5 2.5 0 0 1 10.5 4h3A2.5 2.5 0 0 1 16 6.5V9" />
        <path d="M3 19.5h18" />
      </>
    ),
  },
  {
    id: "Other / not sure",
    label: "Not sure yet",
    sub: "Tell me what you have in mind",
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M9.5 9.3a2.6 2.6 0 0 1 5 .9c0 1.7-2.5 2.3-2.5 3.8M12 17.2h.01" />
      </>
    ),
  },
];
const NOT_SURE = "Other / not sure";
const PROPERTIES = ["House", "Flat", "Period or listed", "Business premises"];
const TIMINGS = ["As soon as I can", "In 1–3 months", "Just getting prices"];
const REPLY_BY = ["Call", "Text", "Email"];
const NEXT = ["Next: your property", "Next: timing", "Last step", "Send my quote request"];
const QUESTIONS = [
  "What needs doing?",
  "Tell me about the property",
  "When would you like it done?",
  "Where should I send your quote?",
];

const tick = (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);

const tile =
  "relative cursor-pointer border-[1.5px] border-black/15 bg-white transition-colors hover:border-accent/60 has-[:checked]:border-2 has-[:checked]:border-accent has-[:checked]:bg-accent/[0.06] has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent";
const chip = `${tile} inline-flex items-center justify-center min-h-11 px-4 rounded-full text-[15px] font-medium text-foreground has-[:checked]:px-[15px]`;
const input =
  "h-[52px] w-full rounded-xl border-[1.5px] border-black/25 bg-white px-3.5 text-base text-foreground placeholder:text-muted/70 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 aria-[invalid=true]:border-red-700";
const label = "text-sm font-semibold text-foreground";
const sr = "sr-only";

type Problem = [string, string?];

export default function QuoteForm() {
  const [step, setStep] = useState(1);
  const [jobs, setJobs] = useState<string[]>([]);
  const [property, setProperty] = useState("");
  const [timing, setTiming] = useState("");
  const [replyBy, setReplyBy] = useState("Call");
  const [error, setError] = useState("");
  const [invalid, setInvalid] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [firstName, setFirstName] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  const val = (n: string) =>
    ((formRef.current?.elements.namedItem(n) as HTMLInputElement | null)?.value ?? "").trim();

  function toggleJob(id: string, on: boolean) {
    setError("");
    setJobs((cur) => {
      if (!on) return cur.filter((j) => j !== id);
      if (id === NOT_SURE) return [NOT_SURE];
      return [...cur.filter((j) => j !== NOT_SURE), id];
    });
  }

  function problem(): Problem | null {
    if (step === 1 && !jobs.length) return ["Pick at least one, or “Not sure yet”."];
    if (step === 2) {
      if (!property) return ["Choose the type of property."];
      if (val("location").length < 2) return ["Enter your postcode or area.", "qf-location"];
    }
    if (step === 3) {
      if (!timing) return ["Choose when you’d like it done."];
      if (val("message").length < 5) return ["Tell me a little about the job.", "qf-message"];
    }
    if (step === 4) {
      if (val("name").length < 2) return ["Enter your name.", "qf-name"];
      const phone = val("phone").replace(/[\s().-]/g, "");
      const email = val("email");
      if (!phone && !email) return ["Enter a mobile or an email so I can reply.", "qf-phone"];
      if (phone && !/^(?:(?:\+|00)44|0)\d{9,10}$/.test(phone)) return ["That phone number doesn’t look right.", "qf-phone"];
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return ["That email address doesn’t look right.", "qf-email"];
    }
    return null;
  }

  function show(n: number) {
    setStep(n);
    setError("");
    setInvalid("");
    if (n > 1) trackEvent("quote_form_step", { form_name: FORM_NAME, step: n });
    requestAnimationFrame(() => {
      const root = rootRef.current;
      if (!root) return;
      if (root.getBoundingClientRect().top < 0) root.scrollIntoView({ behavior: "smooth", block: "start" });
      root.querySelector<HTMLElement>(`[data-step="${n}"] [data-q]`)?.focus({ preventScroll: true });
    });
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const p = problem();
    if (p) {
      setError(p[0]);
      setInvalid(p[1] ?? "");
      if (p[1]) document.getElementById(p[1])?.focus();
      return;
    }
    if (step < TOTAL) {
      show(step + 1);
      return;
    }

    const form = e.currentTarget;
    const fd = new FormData(form);
    fd.set("work-type", jobs.join(", "));
    fd.set("page", window.location.pathname);
    fd.delete("property-choice");
    setState("sending");
    setError("");
    try {
      // On localhost the API route answers OK; on Netlify the static form file takes the post.
      const action = window.location.hostname === "localhost" ? "/api/contact" : "/__forms.html";
      const res = await fetch(action, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(fd as unknown as Record<string, string>).toString(),
      });
      if (!res.ok) throw new Error(String(res.status));
      trackEvent("generate_lead", { form_name: FORM_NAME, work_type: jobs.join(", ") });
      setFirstName(val("name").split(/\s+/)[0] ?? "");
      setState("sent");
      requestAnimationFrame(() => rootRef.current?.querySelector<HTMLElement>("[data-done-title]")?.focus());
    } catch {
      setState("idle");
      setError("That didn’t send. Please try again, or call 07717 772881.");
    }
  }

  function reset() {
    formRef.current?.reset();
    setJobs([]);
    setProperty("");
    setTiming("");
    setReplyBy("Call");
    setState("idle");
    setStep(1);
    setError("");
    setInvalid("");
  }

  const by = replyBy === "Email" ? "by email" : replyBy === "Text" ? "by text" : "with a call";

  return (
    <div
      ref={rootRef}
      id="quote"
      className="scroll-mt-28 overflow-hidden rounded-2xl bg-white shadow-[0_24px_60px_rgba(26,24,22,0.16)] ring-1 ring-black/5"
    >
      {state === "sent" ? (
        <div className="flex flex-col gap-6 bg-accent px-6 py-10 text-white sm:px-10 sm:py-12" aria-live="polite">
          <span className="flex h-[72px] w-[72px] items-center justify-center rounded-full bg-white text-accent" aria-hidden="true">
            <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
          </span>
          <h2 data-done-title tabIndex={-1} className="font-display text-4xl font-normal leading-[1.05] outline-none sm:text-5xl">
            Sent. It’s come <em className="text-[#cfe3c9]">straight to me.</em>
          </h2>
          <p className="-mt-3 text-base leading-relaxed text-white/80">
            {firstName ? `Thanks, ${firstName}. Here’s what happens now.` : "Here’s what happens now."}
          </p>
          <ol className="flex flex-col gap-5">
            {[
              ["I read it myself", "Usually within a day or two."],
              ["We talk it through", `I’ll get back to you ${by}, and if it helps I’ll come and take a look.`],
              ["You get your quote", "Free and no obligation, with no hard sell."],
            ].map(([t, s], i) => (
              <li key={t} className="flex items-start gap-3.5">
                <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full border-[1.5px] border-white/25 text-sm font-bold text-[#cfe3c9]">
                  {i + 1}
                </span>
                <div className="flex flex-col gap-0.5">
                  <b className="text-base font-semibold">{t}</b>
                  <small className="text-sm leading-snug text-white/75">{s}</small>
                </div>
              </li>
            ))}
          </ol>
          <button
            type="button"
            onClick={reset}
            className="h-[54px] rounded-[14px] border-[1.5px] border-white/25 font-semibold transition-colors hover:bg-white/10"
          >
            Send another request
          </button>
        </div>
      ) : (
        <form
          ref={formRef}
          name={FORM_NAME}
          method="POST"
          data-netlify="true"
          netlify-honeypot="bot-field"
          onSubmit={handleSubmit}
          noValidate
          aria-labelledby="qf-title"
        >
          <input type="hidden" name="form-name" value={FORM_NAME} />
          <input type="hidden" name="property" value={property} />
          <p className="hidden" aria-hidden="true">
            <label>
              Don’t fill this in: <input name="bot-field" tabIndex={-1} autoComplete="off" />
            </label>
          </p>

          {/* Header */}
          <div className="flex flex-col gap-4 bg-accent px-5 pb-5 pt-5 text-white sm:px-7">
            <div className="flex flex-col gap-1">
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#cfe3c9]">
                Free quote · no obligation
              </span>
              <h2 id="qf-title" className="font-display text-2xl font-normal leading-tight text-white">
                Get a quote for your decorating
              </h2>
            </div>
            <div className="flex flex-col gap-2 text-[13px] text-white/75">
              <span>
                Step {step} of {TOTAL}
              </span>
              <div className="h-1.5 overflow-hidden rounded-full bg-white/15" aria-hidden="true">
                <span
                  className="block h-full rounded-full bg-[#cfe3c9] transition-[width] duration-300"
                  style={{ width: `${(step / TOTAL) * 100}%` }}
                />
              </div>
            </div>
          </div>

          {/* Steps */}
          <div className="px-5 py-6 sm:px-7">
            {/* Step 1 */}
            <section data-step="1" hidden={step !== 1} className="flex flex-col gap-4">
              <fieldset className="m-0 min-w-0 border-0 p-0">
                <legend data-q tabIndex={-1} className="font-display text-3xl font-normal leading-tight text-foreground outline-none">
                  {QUESTIONS[0]}
                </legend>
                <p className="mb-4 mt-2 text-[15px] text-muted">Pick as many as you like.</p>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {JOBS.map((j) => (
                    <label key={j.id} className={`${tile} flex min-h-[118px] flex-col gap-2.5 rounded-[14px] p-4 has-[:checked]:p-[15.5px]`}>
                      <input
                        type="checkbox"
                        className={sr}
                        value={j.id}
                        checked={jobs.includes(j.id)}
                        onChange={(e) => toggleJob(j.id, e.target.checked)}
                      />
                      <span
                        className={`absolute right-3 top-3 flex h-[22px] w-[22px] items-center justify-center rounded-full border-[1.5px] ${
                          jobs.includes(j.id) ? "border-accent bg-accent text-white" : "border-black/25 text-transparent"
                        }`}
                        aria-hidden="true"
                      >
                        {tick}
                      </span>
                      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="text-accent">
                        {j.icon}
                      </svg>
                      <span className="text-base font-semibold leading-tight text-foreground">{j.label}</span>
                      <span className="text-[13px] leading-snug text-muted">{j.sub}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            </section>

            {/* Step 2 */}
            <section data-step="2" hidden={step !== 2} className="flex flex-col gap-5">
              <h3 data-q tabIndex={-1} className="font-display text-3xl font-normal leading-tight text-foreground outline-none">
                {QUESTIONS[1]}
              </h3>
              <fieldset className="m-0 flex min-w-0 flex-col gap-2 border-0 p-0">
                <legend className={`${label} mb-2`}>Type of property</legend>
                <div className="flex flex-wrap gap-2">
                  {PROPERTIES.map((p) => (
                    <label key={p} className={chip}>
                      <input type="radio" name="property-choice" value={p} className={sr} checked={property === p} onChange={() => { setProperty(p); setError(""); }} />
                      {p}
                    </label>
                  ))}
                </div>
              </fieldset>
              <div className="flex flex-col gap-2">
                <label htmlFor="qf-location" className={label}>
                  Postcode or area
                </label>
                <input id="qf-location" name="location" type="text" autoComplete="postal-code" placeholder="e.g. BA2 or Keynsham" className={input} aria-invalid={invalid === "qf-location" || undefined} />
                <small className="text-[13px] text-muted">I cover Bath, Keynsham and the rest of BANES.</small>
              </div>
            </section>

            {/* Step 3 */}
            <section data-step="3" hidden={step !== 3} className="flex flex-col gap-5">
              <h3 data-q tabIndex={-1} className="font-display text-3xl font-normal leading-tight text-foreground outline-none">
                {QUESTIONS[2]}
              </h3>
              <fieldset className="m-0 flex min-w-0 flex-col gap-2 border-0 p-0">
                <legend className={`${label} mb-2`}>When do you want to start?</legend>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {TIMINGS.map((t) => (
                    <label key={t} className={`${chip} px-2 text-sm`}>
                      <input type="radio" name="timing" value={t} className={sr} checked={timing === t} onChange={() => { setTiming(t); setError(""); }} />
                      {t}
                    </label>
                  ))}
                </div>
              </fieldset>
              <div className="flex flex-col gap-2">
                <label htmlFor="qf-message" className={label}>
                  Tell me about the job
                </label>
                <textarea
                  id="qf-message"
                  name="message"
                  rows={4}
                  placeholder="e.g. Living room and hallway, walls and woodwork. Some cracks to fill."
                  className={`${input} h-auto resize-y py-3`}
                  aria-invalid={invalid === "qf-message" || undefined}
                />
                <small className="text-[13px] text-muted">Rough room count or sizes help me price it.</small>
              </div>
            </section>

            {/* Step 4 */}
            <section data-step="4" hidden={step !== 4} className="flex flex-col gap-5">
              <h3 data-q tabIndex={-1} className="font-display text-3xl font-normal leading-tight text-foreground outline-none">
                {QUESTIONS[3]}
              </h3>
              <div className="flex flex-col gap-2">
                <label htmlFor="qf-name" className={label}>Your name</label>
                <input id="qf-name" name="name" type="text" autoComplete="name" placeholder="e.g. Sarah Jones" className={input} aria-invalid={invalid === "qf-name" || undefined} />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="qf-phone" className={label}>Mobile</label>
                <input id="qf-phone" name="phone" type="tel" autoComplete="tel" placeholder="07…" className={input} aria-invalid={invalid === "qf-phone" || undefined} />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="qf-email" className={label}>Email</label>
                <input id="qf-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" className={input} aria-invalid={invalid === "qf-email" || undefined} />
                <small className="text-[13px] text-muted">A mobile or an email is enough.</small>
              </div>
              <fieldset className="m-0 flex min-w-0 flex-col gap-2 border-0 p-0">
                <legend className={`${label} mb-2`}>Best way to reply</legend>
                <div className="grid grid-cols-3 gap-2">
                  {REPLY_BY.map((r) => (
                    <label key={r} className={`${chip} px-2 text-sm`}>
                      <input type="radio" name="reply_by" value={r} className={sr} checked={replyBy === r} onChange={() => setReplyBy(r)} />
                      {r}
                    </label>
                  ))}
                </div>
              </fieldset>
              <p className="text-[13px] leading-snug text-muted">
                Only used to reply about your quote.{" "}
                <a href="/privacy" className="text-accent underline">Privacy policy</a>
              </p>
            </section>

            <p role="alert" className="mt-4 text-[15px] font-semibold text-red-700 empty:hidden">
              {error}
            </p>
          </div>

          {/* Footer */}
          <div className="flex flex-col gap-3 border-t border-black/10 px-5 pb-6 pt-4 sm:px-7">
            <div className="flex gap-2.5">
              {step > 1 && (
                <button
                  type="button"
                  onClick={() => show(step - 1)}
                  className="h-[54px] rounded-[14px] border-[1.5px] border-black/20 bg-white px-[18px] font-semibold text-foreground hover:border-accent/60"
                >
                  Back
                </button>
              )}
              <button
                type="submit"
                disabled={state === "sending"}
                className="flex h-[54px] flex-1 items-center justify-center gap-2 rounded-[14px] bg-accent text-[17px] font-bold text-white shadow-lg shadow-accent/25 transition-colors hover:bg-accent-soft disabled:cursor-progress disabled:opacity-60"
              >
                <span>{state === "sending" ? "Sending…" : NEXT[step - 1]}</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </button>
            </div>
            {step === 1 && (
              <p className="text-center text-[13px] text-muted">Takes about a minute. It all comes straight to me.</p>
            )}
          </div>
        </form>
      )}
    </div>
  );
}
