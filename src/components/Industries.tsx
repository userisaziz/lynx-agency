import { industries } from '../data/industries';

export function Industries() {
  return (
    <section id="industries" className="ind-sec" data-8b-section="industries">
      <div className="ind__hold">
        <div className="ind__head">
          <h2 className="m-text-3" data-8b-motion="lines" data-8b-split="lines">
            Eight trades, twenty-five designs
          </h2>
          <p className="m-text">
            Every design in the library was made for a particular kind of business. These are the trades we cover, and what is in each.
          </p>
        </div>
        <div className="ind__track">
          {industries.map(industry => (
            <article key={industry.name} className="ind">
              <div className="ind__lift">
                <figure className="ind__photo m-photo">
                  <img src={industry.src} alt={industry.alt} width={760} height={950} loading="lazy" />
                  <figcaption className="ind__over">
                    <span className="m-badge">{industry.count}</span>
                    <h3 className="m-text-4">{industry.name}</h3>
                  </figcaption>
                </figure>
                <p className="m-text-7 ind__text">{industry.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
