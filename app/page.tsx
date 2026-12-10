import HeroLogo from "@/components/HeroLogo";
import Star from "@/components/Star";
import DjCarousel from "@/components/DjCarousel";
import Events from "@/components/Events";
import Lineup from "@/components/Lineup";
import { getPosts } from "@/lib/instagram";
import { site, nextAffair as n, events } from "@/lib/site";

function eventJsonLd() {
  const org = { "@type": "Organization", name: "affairs.mt", url: "https://affairs.mt", sameAs: [site.instagram] };
  return {
    "@context": "https://schema.org",
    "@graph": [
      { ...org, "@id": "https://affairs.mt/#org", logo: "https://affairs.mt/img/logo-black.png" },
      {
        "@type": "Event",
        name: `affairs.mt at ${n.venue}`,
        description: n.blurb[0],
        startDate: n.startIso,
        endDate: n.endIso,
        eventStatus: "https://schema.org/EventScheduled",
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        image: ["https://affairs.mt/img/feed/tickets-qr.webp", "https://affairs.mt/og-affairs.jpg"],
        location: {
          "@type": "Place",
          name: n.venue,
          address: { "@type": "PostalAddress", addressLocality: n.area, addressRegion: "St Julian's", addressCountry: "MT" },
        },
        performer: n.lineup.map((d) => ({ "@type": "Person", name: d.name })),
        organizer: { "@id": "https://affairs.mt/#org" },
        typicalAgeRange: "17-",
        offers: {
          "@type": "Offer",
          name: n.ticketName,
          price: n.price.replace(/[^\d.]/g, ""),
          priceCurrency: "EUR",
          availability: "https://schema.org/InStock",
          url: n.ticketUrl,
          validFrom: "2026-10-01",
        },
      },
    ],
  };
}

export default function Home() {
  const posts = getPosts(5);
  // DJ carousel sits in the second slot, after the first post.
  const feed = [posts[0], "djs" as const, ...posts.slice(1)].filter(Boolean);
  const marquee = ["Good people", "Better nights", ...n.sound];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(eventJsonLd()).replace(/</g, "\\u003c") }}
      />
      <header className="bar">
        <a href="#top" className="bar-logo" aria-label="AFFAIRS home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/logo-white.png" alt="" width={871} height={311} />
        </a>
        <nav className="bar-nav">
          <a href="#lineup">Lineup</a>
          <a href="#events">Events</a>
          <a href="#feed">Instagram</a>
          <a href={n.ticketUrl} className="bar-ticket" target="_blank" rel="noopener">
            Tickets <span>{n.price}</span>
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
            <span>{n.weekday}</span>
            <span>
              {n.day}.{n.month}.{n.year.slice(2)}
            </span>
          </p>
          <h1 className="sr-only">AFFAIRS</h1>
          <HeroLogo />
          <p className="hero-where">
            {n.venue} <Star /> {n.area} <Star /> {n.doors}&ndash;{n.close}
          </p>
          <div className="hero-cta">
            <a href={n.ticketUrl} target="_blank" rel="noopener" className="btn">
              Get tickets <span>{n.price}</span>
            </a>
            <a href="#lineup" className="btn btn-ghost">
              See the lineup
            </a>
          </div>
          <p className="hero-note">
            {n.ticketName} &middot; {n.ageNote}
          </p>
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

        <section id="lineup" className="lineup">
          <p className="label">
            <span>01</span> Lineup &mdash; {n.day}.{n.month}
          </p>
          <Lineup djs={n.lineup} />
        </section>

        <section className="story">
          <p className="label">
            <span>02</span> The season
          </p>
          <p className="story-lead">{n.blurb[0]}</p>
          <div className="story-side">
            <p>{n.blurb[1]}</p>
            <p className="story-em">{n.blurb[2]}</p>
            <a href={n.ticketUrl} target="_blank" rel="noopener" className="btn">
              Tickets available now
            </a>
            <p className="story-small">Limited capacity. {n.ageNote}.</p>
          </div>
        </section>

        <Events upcoming={events.upcoming} past={events.past} instagram={site.instagram} ageNote={n.ageNote} />

        <section id="feed" className="feed">
          <div className="feed-head">
            <p className="label">
              <span>04</span> Instagram
            </p>
            <a href={site.instagram} target="_blank" rel="noopener" className="feed-handle">
              {site.handle}
            </a>
          </div>
          <ul className="feed-grid">
            {feed.map((p) => (
              <li key={p === "djs" ? "djs" : p.id}>
                {p === "djs" ? (
                  <DjCarousel djs={n.lineup} href={site.instagram} />
                ) : (
                  <a href={p.href} target="_blank" rel="noopener" className="tile">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.image} alt={p.caption || "AFFAIRS on Instagram"} loading="lazy" width={720} height={900} />
                    <span>{p.caption}</span>
                  </a>
                )}
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="foot">
        <p className="foot-closer">{n.closer}</p>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/img/logo-white.png" alt="AFFAIRS" width={871} height={311} className="foot-mark" loading="lazy" />
        <div className="foot-row">
          <a href={site.instagram} target="_blank" rel="noopener">Instagram</a>
          <a href={n.ticketUrl} target="_blank" rel="noopener">Tickets</a>
          <span>{n.ageNote}</span>
          <span>&copy; {site.year} AFFAIRS</span>
        </div>
      </footer>
    </>
  );
}
