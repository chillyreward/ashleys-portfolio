import Image from 'next/image';
import { PROFILE, FOCUS, PROJECTS } from '@/lib/profile';

const wrap = 'mx-auto w-full max-w-6xl px-5 md:px-8';

const SYSTEM = ['Soil', 'Water', 'Crop', 'Energy', 'Machine', 'Web'];

function CropMarks() {
  const c = 'absolute h-4 w-4 border-bark/70';
  return (
    <>
      <span className={`${c} -left-2 -top-2 border-l border-t`} />
      <span className={`${c} -right-2 -top-2 border-r border-t`} />
      <span className={`${c} -bottom-2 -left-2 border-b border-l`} />
      <span className={`${c} -bottom-2 -right-2 border-b border-r`} />
    </>
  );
}

export default function Home() {
  const hasEmail = !PROFILE.email.startsWith('TODO');
  const links = PROFILE.links.filter((l) => l.href !== 'TODO');

  return (
    <div>
      {/* Title-block header */}
      <header className="border-b border-bark/25 bg-sheet/70 backdrop-blur">
        <div className={`${wrap} flex h-14 items-center justify-between`}>
          <a href="#top" className="font-display text-lg font-semibold tracking-tight">
            Ashley
          </a>
          <nav aria-label="Main" className="flex items-center gap-1 text-sm">
            {[
              ['About', '#about'],
              ['Focus', '#focus'],
              ['Contact', '#contact'],
            ].map(([l, h]) => (
              <a key={h} href={h} className="rounded-full px-3 py-1.5 text-bark/80 transition-colors hover:bg-bark/10 hover:text-ink">
                {l}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className={`${wrap} grid items-center gap-12 py-14 md:grid-cols-[1.15fr_0.85fr] md:py-20`}>
          <div className="rise">
            <p className="label">Sheet 01 · Portfolio</p>
            <h1 className="mt-4 font-display text-5xl font-medium leading-[1.02] tracking-tight md:text-7xl">
              Ashley<span className="text-moss">.</span>
            </h1>
            <p className="mt-5 max-w-md font-display text-xl italic leading-snug text-bark md:text-2xl">
              {PROFILE.tagline}
            </p>

            <dl className="mt-9 grid max-w-md grid-cols-[110px_1fr] border-t border-bark/30 text-sm">
              {[
                ['Programme', PROFILE.degree],
                ['University', PROFILE.school],
                ['Also', PROFILE.role],
                ['Location', PROFILE.location],
              ].map(([k, v]) => (
                <div key={k} className="contents">
                  <dt className="border-b border-bark/15 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-clay">{k}</dt>
                  <dd className="border-b border-bark/15 py-2.5 font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <figure className="rise mx-auto w-full max-w-sm [animation-delay:120ms]">
            <div className="relative">
              <CropMarks />
              <div className="relative aspect-[4/5] overflow-hidden bg-sand">
                <Image
                  src="/images/ashley.jpg"
                  alt="Portrait of Ashley"
                  fill
                  priority
                  sizes="(min-width: 768px) 380px, 90vw"
                  className="object-cover"
                />
              </div>
            </div>
            <figcaption className="mt-4 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-clay">
              <span>Fig. 01</span>
              <span className="h-px flex-1 mx-3 bg-bark/25" />
              <span>Ashley, {PROFILE.location.split(',')[0]}</span>
            </figcaption>
          </figure>
        </section>

        {/* System flow */}
        <section aria-label="Systems" className="border-y border-bark/25 bg-sheet/60">
          <div className={`${wrap} py-6`}>
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-3 font-mono text-xs uppercase tracking-[0.14em] text-bark">
              {SYSTEM.map((s, i) => (
                <li key={s} className="flex items-center gap-2">
                  <span className="rounded-full border border-bark/40 px-3.5 py-1.5">{s}</span>
                  {i < SYSTEM.length - 1 && <span aria-hidden="true" className="text-clay">→</span>}
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* About */}
        <section id="about" className={`${wrap} grid gap-8 py-16 md:grid-cols-[200px_1fr] md:py-24`}>
          <p className="label">01 · About</p>
          <div className="max-w-2xl space-y-5 text-lg leading-relaxed text-ink/85">
            {PROFILE.about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </section>

        {/* Focus */}
        <section id="focus" className={`${wrap} pb-16 md:pb-24`}>
          <p className="label mb-6">02 · Focus</p>
          <div className="grid gap-4 md:grid-cols-2">
            {FOCUS.map((f, i) => (
              <article key={f.title} className="border border-bark/30 bg-sheet p-7">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-moss">Spec {String(i + 1).padStart(2, '0')}</p>
                <h2 className="mt-3 font-display text-2xl font-medium tracking-tight">{f.title}</h2>
                <p className="mt-3 text-[15px] text-ink/80">{f.body}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {f.tags.map((t) => (
                    <li key={t} className="rounded-full border border-bark/30 px-3 py-1 text-xs text-bark">{t}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* Projects (hidden until there are entries) */}
        {PROJECTS.length > 0 && (
          <section id="projects" className={`${wrap} pb-16 md:pb-24`}>
            <p className="label mb-6">03 · Projects</p>
            <div className="grid gap-4 md:grid-cols-2">
              {PROJECTS.map((p) => (
                <article key={p.title} className="border border-bark/30 bg-sheet p-7">
                  <h3 className="font-display text-xl">{p.title}</h3>
                  <p className="mt-2 text-sm text-ink/80">{p.summary}</p>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Contact */}
        <section id="contact" className="bg-ink text-sheet">
          <div className={`${wrap} flex flex-col justify-between gap-8 py-14 md:flex-row md:items-end md:py-20`}>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-sheet/55">Contact</p>
              <h2 className="mt-3 font-display text-3xl font-medium tracking-tight md:text-5xl">Let&apos;s build something.</h2>
            </div>
            <div className="flex flex-wrap gap-3">
              {hasEmail && (
                <a href={`mailto:${PROFILE.email}`} className="rounded-full bg-sheet px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-white">
                  {PROFILE.email}
                </a>
              )}
              {links.map((l) => (
                <a key={l.label} href={l.href} className="rounded-full border border-sheet/40 px-6 py-3 text-sm font-semibold transition-colors hover:bg-sheet/10">
                  {l.label}
                </a>
              ))}
              {!hasEmail && links.length === 0 && (
                <span className="font-mono text-xs text-sheet/50">Contact details coming soon</span>
              )}
            </div>
          </div>
          <div className="border-t border-sheet/15">
            <p className={`${wrap} py-4 font-mono text-[11px] uppercase tracking-[0.14em] text-sheet/45`}>© Ashley · {new Date().getFullYear()}</p>
          </div>
        </section>
      </main>
    </div>
  );
}
