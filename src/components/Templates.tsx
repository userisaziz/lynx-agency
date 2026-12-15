import { useState } from 'react';
import { filters, templates } from '../data/templates';
import { ArrowLink } from './ArrowLink';
import { Button } from './Button';

export function Templates() {
  const [filter, setFilter] = useState('all');
  const shown = templates.filter(template => filter === 'all' || template.category === filter).length;

  return (
    <section id="templates" className="tpl-sec" data-8b-section="templates">
      <div className="tpl__head">
        <h2 className="m-text-3 tpl__title" data-8b-motion="lines" data-8b-split="lines">
          Twenty-five designs, ready to fit
        </h2>
        <p className="m-text">
          Every design below is a finished, working page. Open one, scroll the whole thing, then tell us which one you want and what to put in it.
        </p>
      </div>
      <div className="tpl__bar">
        <div className="tpl__filters" role="group" aria-label="Filter designs by industry">
          {filters.map(item => (
            <button
              key={item.id}
              className="tpl__filter"
              type="button"
              aria-pressed={filter === item.id}
              onClick={() => setFilter(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
        <p className="m-text-5 tpl__count" aria-live="polite">
          {shown === 1 ? '1 design' : `${shown} designs`}
        </p>
      </div>

      <div className="tpl__grid">
        {templates.map(template => (
          <article
            key={template.slug}
            className="tpl"
            data-category={template.category}
            hidden={filter !== 'all' && template.category !== filter}
          >
            <figure className="tpl__shot m-photo">
              <img src={`/previews/${template.slug}.jpg`} alt={template.shotAlt} width={1280} height={800} loading="lazy" />
            </figure>
            <div className="tpl__top">
              <h3 className="m-text-4">{template.name}</h3>
              <span className="m-badge tpl__cat">{template.categoryLabel}</span>
            </div>
            <p className="m-text-7 tpl__text">{template.description}</p>
            <ArrowLink className="tpl__link" href={`/templates/${template.slug}/index.html`}>
              Open preview
            </ArrowLink>
          </article>
        ))}

        <div className="tpl tpl--cta m-surface">
          <div>
            <h3 className="m-text-4">None of these is quite right?</h3>
            <p className="m-text-7 tpl__text">
              Tell us what your business does and we will tell you which design is closest, or whether it is better to start from a blank page.
            </p>
          </div>
          <Button href="#contact">Tell us what you need</Button>
        </div>
      </div>
    </section>
  );
}
