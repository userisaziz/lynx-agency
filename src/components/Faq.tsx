import { faqs } from '../data/faq';
import { PHONE } from '../data/contact';
import { ArrowLink } from './ArrowLink';

export function Faq() {
  return (
    <section id="faq" className="faq" data-8b-section="faq">
      <div className="faq__side">
        <h2 className="m-text-3" data-8b-motion="lines" data-8b-split="lines">
          Before you start
        </h2>
        <div className="faq__photo m-photo u-drift" data-8b-motion="drift">
          <img
            src="https://images.unsplash.com/photo-1777222524319-88fd14485430?ixlib=rb-4.1.0&auto=format&fit=crop&w=560&q=60"
            alt="Dark rocks running out into a calm sea at dusk"
            width={900}
            height={1125}
            loading="lazy"
          />
          <div className="faq__ask m-surface-2">
            <h3 className="m-text-4">Just ask</h3>
            <p className="m-text-7">Tell us what your business does and we will point you at the design that fits.</p>
            <ArrowLink href={`tel:${PHONE}`}>Call {PHONE}</ArrowLink>
          </div>
        </div>
      </div>
      <div className="faq__list">
        {faqs.map(faq => (
          <details key={faq.question} className="faq__item m-surface-2">
            <summary className="m-text-4">
              {faq.question}
              <span className="faq__plus" aria-hidden="true" />
            </summary>
            <p className="m-text">{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
