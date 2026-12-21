import Image from 'next/image';
import { PROFILE, FOCUS, PROJECTS } from '@/lib/profile';
import { Roots } from '@/components/Roots';

const wrap = 'mx-auto w-full max-w-6xl px-5 md:px-8';
const btn =
  'inline-flex min-h-[48px] items-center justify-center rounded-full px-7 text-[15px] font-semibold transition-colors';

function Seedling() {
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true" className="grow absolute -top-14 left-1/2 h-28 w-28 -translate-x-1/2 md:-top-16 md:h-32 md:w-32">
      <path d="M60 120V62" stroke="#8FB56A" strokeWidth="4" strokeLinecap="round" />
      <path d="M60 66C34 66 20 50 20 28c26 0 40 16 40 38Z" fill="#8FB56A" />
      <path d="M60 58C60 36 74 20 100 20c0 24-14 38-40 38Z" fill="#B7D393" />
    </svg>
  );
}

export default function Home() {
  const hasEmail = !PROFILE.email.startsWith('TODO');
  const links = PROFILE.links.filter((l) => l.href !== 'TODO');
  const contactHref = hasEmail ? `mailto:${PROFILE.email}` : '#contact';

  return (
    <div className="relative overflow-x-clip">
      <Roots />

      <header className="absolute inset-x-0 top-0 z-20">
        <div className={`${wrap} flex h-20 items-center justify-between`}>
          <a href="#top" className="font-display text-xl font-bold tracking-tight text-sand">Ashley</a>
          <nav aria-label="Main" className="flex items-center gap-1 text-[15px]">
            {[['About', '#about'], ['Focus', '#focus'], ['Contact', '#contact']].map(([l, h]) => (
              <a key={h} href={h} className="flex min-h-[44px] items-center rounded-full px-4 text-sand/85 hover:bg-sand/10 hover:text-sand">
                {l}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main id="top">
        {/* Topsoil */}
        <section className="grain relative bg-topsoil pb-24 pt-32 md:pb-32 md:pt-40">
          <div className={`${wrap} grid items-center gap-16 md:grid-cols-[1.2fr_0.8fr] md:pl-28 lg:pl-32`}>
            <div>
              <h1 className="font-display text-[clamp(4.5rem,16vw,9.5rem)] font-extrabold leading-[0.88] tracking-[-0.04em] text-sand">
                Ashley
              </h1>
              <p className="mt-8 max-w-lg font-display text-[clamp(1.35rem,3.2vw,1.9rem)] font-light leading-snug text-sand/90">
                {PROFILE.tagline}
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <a href={contactHref} className={`${btn} bg-sand text-topsoil hover:bg-clay`}>Say hello</a>
                <a href="#about" className={`${btn} border border-sand/40 text-sand hover:border-sand hover:bg-sand/10`}>About me</a>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[340px] md:max-w-none">
              <Seedling />
              <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[28px] bg-loam ring-1 ring-sand/20">
                <Image
                  src="/images/ashley.jpg"
                  alt="Portrait of Ashley"
                  fill
                  priority
                  sizes="(min-width: 768px) 38vw, 340px"
                  className="object-cover object-[50%_25%]"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Humus */}
        <section id="about" className="grain relative bg-humus py-24 md:py-32">
          <div className={`${wrap} grid gap-14 md:grid-cols-[1.4fr_0.6fr] md:pl-28 lg:pl-32`}>
            <div className="space-y-8">
              {PROFILE.about.map((p, i) => (
                <p
                  key={p}
                  className={
                    i === 0
                      ? 'font-display text-[clamp(1.7rem,4vw,2.7rem)] font-medium leading-[1.2] tracking-tight text-sand'
                      : 'max-w-xl text-lg text-sand/80'
                  }
                >
                  {p}
                </p>
              ))}
            </div>
            <dl className="self-start text-[15px]">
              {[
                ['Studying', PROFILE.degree],
                ['At', PROFILE.school],
                ['Also', PROFILE.role],
                ['Based in', PROFILE.location],
              ].map(([k, v]) => (
                <div key={k} className="border-t border-sand/20 py-4">
                  <dt className="text-sand/60">{k}</dt>
                  <dd className="mt-0.5 font-display text-xl font-semibold text-sand">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Subsoil */}
        <section id="focus" className="grain relative bg-loam py-24 md:py-32">
          <div className={`${wrap} md:pl-28 lg:pl-32`}>
            <h2 className="font-display text-[clamp(2.2rem,5vw,3.6rem)] font-bold leading-none tracking-tight">Where I work</h2>
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {FOCUS.map((f, i) => (
                <article
                  key={f.title}
                  className={
                    i === 0
                      ? 'rounded-[28px] bg-sand p-8 text-topsoil md:p-10'
                      : 'rounded-[28px] border border-sand/35 p-8 md:p-10'
                  }
                >
                  <h3 className="font-display text-3xl font-bold leading-tight">{f.title}</h3>
                  <p className={`mt-4 text-lg ${i === 0 ? 'text-topsoil/80' : 'text-sand/80'}`}>{f.body}</p>
                  <ul className="mt-8 flex flex-wrap gap-2">
                    {f.tags.map((t) => (
                      <li
                        key={t}
                        className={`rounded-full px-4 py-1.5 text-sm font-medium ${i === 0 ? 'bg-topsoil/10' : 'bg-sand/10'}`}
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            {PROJECTS.length > 0 && (
              <div className="mt-16">
                <h2 className="font-display text-3xl font-bold">Projects</h2>
                <ul className="mt-6 grid gap-4 md:grid-cols-2">
                  {PROJECTS.map((p) => (
                    <li key={p.title} className="rounded-2xl border border-sand/25 p-6">
                      <h3 className="font-display text-xl font-semibold">{p.title}</h3>
                      <p className="mt-2 text-sand/80">{p.summary}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>

        {/* Bedrock-ward clay */}
        <section id="contact" className="grain relative bg-umber py-28 md:py-40">
          <div className={`${wrap} md:pl-28 lg:pl-32`}>
            <h2 className="font-display text-[clamp(2.6rem,8vw,6rem)] font-extrabold leading-[0.95] tracking-[-0.03em] text-topsoil">
              Let&apos;s grow<br />something.
            </h2>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              {hasEmail ? (
                <a href={`mailto:${PROFILE.email}`} className={`${btn} bg-topsoil text-sand hover:bg-humus`}>{PROFILE.email}</a>
              ) : (
                <p className="rounded-2xl bg-topsoil px-5 py-3 text-sand">Contact details coming soon.</p>
              )}
              {links.map((l) => (
                <a key={l.label} href={l.href} className={`${btn} border border-topsoil/50 text-topsoil hover:bg-topsoil/10`}>{l.label}</a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-topsoil py-8 text-center text-sm text-sand/60">© {new Date().getFullYear()} {PROFILE.name}</footer>
    </div>
  );
}
