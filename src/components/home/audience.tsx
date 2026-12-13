import { audienceContent } from "@/content/audience";

export function Audience() {
  const rowA = [...audienceContent.rowA, ...audienceContent.rowA, ...audienceContent.rowA];
  const rowB = [...audienceContent.rowB, ...audienceContent.rowB, ...audienceContent.rowB];

  return (
    <section id="audience" data-theme="light" className="audience">
      <div className="site-container">
        <p className="eyebrow text-pine-700">06 / Who we work with</p>
        <h2 className="type-section mt-3">{audienceContent.title}</h2>
      </div>
      <div className="chip-marquee mt-10" aria-hidden="true">
        <div className="chip-marquee__track">
          {rowA.map((item, index) => (
            <span key={`a-${item}-${index}`} className="chip">
              {item}
            </span>
          ))}
        </div>
      </div>
      <div className="chip-marquee chip-marquee--rev mt-4" aria-hidden="true">
        <div className="chip-marquee__track">
          {rowB.map((item, index) => (
            <span key={`b-${item}-${index}`} className="chip">
              {item}
            </span>
          ))}
        </div>
      </div>
      <p className="sr-only">
        {[...audienceContent.rowA, ...audienceContent.rowB].join(", ")}
      </p>
      <div className="site-container mt-10">
        <p className="max-w-[62ch] text-text-600">{audienceContent.closing}</p>
      </div>
    </section>
  );
}
