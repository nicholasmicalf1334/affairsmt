import type { AffairEvent } from "@/lib/site";
import Star from "./Star";

// Every night so far, newest first. Nights without a poster get a type card.
export default function Archive({ nights, instagram }: { nights: AffairEvent[]; instagram: string }) {
  return (
    <section id="archive" className="archive">
      <div className="archive-head">
        <div>
          <p className="label">
            <span>02</span> The archive
          </p>
          <h2 className="archive-title">Past affairs</h2>
        </div>
        <p className="archive-sub">
          {nights.length} nights. A different room every time.
        </p>
      </div>

      <ol className="archive-grid">
        {nights.map((e, i) => (
          <li key={e.id} className="night">
            <a href={instagram} target="_blank" rel="noopener" className="night-art">
              {e.poster ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={e.poster} alt={`AFFAIRS ${e.date} poster`} width={720} height={900} loading="lazy" />
              ) : (
                <span className="night-type">
                  <span className="night-type-top">
                    <Star /> {e.weekday}
                  </span>
                  <span className="night-type-title">{e.title}</span>
                  <span className="night-type-date">{e.date}</span>
                </span>
              )}
              <span className="night-no">{String(nights.length - i).padStart(2, "0")}</span>
              {i === 0 && <span className="night-flag">Latest</span>}
            </a>
            <div className="night-meta">
              <span className="night-date">{e.date}</span>
              <span className="night-venue">{e.venue}</span>
            </div>
            <p className="night-title">{e.title}</p>
            {e.lineup && <p className="night-lineup">{e.lineup.join(" / ")}</p>}
          </li>
        ))}
      </ol>
    </section>
  );
}
