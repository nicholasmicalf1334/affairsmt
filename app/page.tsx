import HeroLogo from "@/components/HeroLogo";
import Star from "@/components/Star";
import Archive from "@/components/Archive";
import Scramble from "@/components/Scramble";
import { site, status, archive, rooms } from "@/lib/site";

function jsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://affairs.mt/#org",
    name: "AFFAIRS",
    url: "https://affairs.mt",
    logo: "https://affairs.mt/img/logo-black.png",
    sameAs: [site.instagram],
  };
}

export default function Home() {
  const marquee = ["Good people", "Better nights", status.tagline, ...status.sound];
  const stats = [
    { n: archive.length, l: "Nights" },
    { n: rooms.length, l: "Rooms" },
    { n: 0, l: "Same lineup twice" },
    { n: 1, l: "Crowd" },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd()).replace(/</g, "\\u003c") }}
      />
      <header className="bar">
        <a href="#top" className="bar-logo" aria-label="AFFAIRS home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/logo-white.png" alt="" width={871} height={311} />
        </a>
        <nav className="bar-nav">
          <a href="#about">About</a>
          <a href="#archive">Archive</a>
          <a href="#follow">Instagram</a>
          <a href={site.instagram} className="bar-ticket" target="_blank" rel="noopener">
            Follow <span>{site.handle}</span>
          </a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-orbit" aria-hidden>
            <span />
            <span />
          </div>
          <p className="hero-kicker">
            <span>{status.season}</span>
            <span>{status.state}</span>
          </p>
          <h1 className="sr-only">AFFAIRS</h1>
          <HeroLogo />
          <p className="hero-where">
            Good people <Star /> Better nights <Star /> Malta
          </p>
          <p className="hero-next">
            Next affair <b>{status.next}</b>
          </p>
          <div className="hero-cta">
            <a href={site.instagram} target="_blank" rel="noopener" className="btn">
              Follow for the next drop
            </a>
            <a href="#archive" className="btn btn-ghost">
              Past affairs
            </a>
          </div>
        </section>

        <div className="marquee" aria-hidden>
          <div className="marquee-track">
            {[0, 1].map((k) => (
              <span key={k}>
                {marquee.map((w) => (
                  <span key={w}>
                    {w} <Star />
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>

        <section id="about" className="story">
          <p className="label">
            <span>01</span> About
          </p>
          <p className="story-lead">{status.manifesto.lead}</p>
          <div className="story-side">
            <p>{status.manifesto.body}</p>
            <p className="story-em">{status.manifesto.sign}</p>
          </div>
          <dl className="stats">
            {stats.map((s) => (
              <div key={s.l}>
                <dt>{s.l}</dt>
                <dd>{String(s.n).padStart(2, "0")}</dd>
              </div>
            ))}
          </dl>
          <ul className="rooms" aria-label="Rooms we've played">
            {rooms.map((r) => (
              <li key={r}>{r}</li>
            ))}
            <li className="rooms-next">Next: ?</li>
          </ul>
        </section>

        <Archive nights={archive} instagram={site.instagram} />
      </main>

      <footer id="follow" className="foot">
        <div className="teaser">
          <div className="teaser-head">
            <p className="label">
              <span>03</span> Next affair
            </p>
            <p className="teaser-live">Loading</p>
          </div>
          <Scramble />
          <dl className="teaser-spec">
            <div>
              <dt>Venue</dt>
              <dd>Classified</dd>
            </div>
            <div>
              <dt>Lineup</dt>
              <dd>All new</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd>Being planned</dd>
            </div>
          </dl>
          <div className="teaser-cta">
            <p>{status.closer} It drops on Instagram first.</p>
            <a href={site.instagram} target="_blank" rel="noopener" className="btn">
              Follow {site.handle}
            </a>
          </div>
        </div>

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/img/logo-white.png" alt="AFFAIRS" width={871} height={311} className="foot-mark" loading="lazy" />
        <div className="foot-row">
          <a href={site.instagram} target="_blank" rel="noopener">Instagram</a>
          <span>{status.tagline}</span>
          <span>17+ | Physical ID required</span>
          <span>&copy; {site.year} AFFAIRS</span>
        </div>
      </footer>
    </>
  );
}
