import type { CSSProperties } from 'react';
import { services } from '../data/services';
import { ArrowLink } from './ArrowLink';
import { Button } from './Button';

export function Services() {
  return (
    <section id="services" className="svc-sec" data-8b-section="services">
      <div className="svc__panel u-panel">
        <div className="svc__head">
          <h2 className="m-text-3 svc__title" data-8b-motion="lines" data-8b-split="lines">
            Three ways to get a site
          </h2>
          <div className="svc__aside">
            <p className="m-text">
              Every build starts with a short conversation about your business. Tell us what you do and we will tell you which of these fits.
            </p>
            <Button href="#templates">See the templates</Button>
          </div>
        </div>
        <div className="svc__rows">
          {services.map(service => (
            <article
              key={service.title}
              className={service.flip ? 'svc svc--flip' : 'svc'}
              style={service.offsets as CSSProperties}
            >
              <div className="svc__card m-surface">
                <h3 className="m-text-4">{service.title}</h3>
                <p className="m-text-7 svc__line">{service.line}</p>
                <dl className="svc__facts">
                  {service.facts.map(fact => (
                    <div key={fact.label}>
                      <dt className="m-text-5">{fact.label}</dt>
                      <dd className="m-text-7">{fact.value}</dd>
                    </div>
                  ))}
                </dl>
                <div className="svc__foot">
                  <p className="svc__scope">
                    <span className="m-text-4">{service.scopeTitle}</span>
                    <span className="m-text-7">{service.scopeNote}</span>
                  </p>
                  <ArrowLink href={service.linkHref}>{service.linkLabel}</ArrowLink>
                </div>
              </div>
              {service.photos.map(photo => (
                <figure key={photo.src} className="svc__photo m-photo">
                  <img src={photo.src} alt={photo.alt} width={900} height={900} loading="lazy" />
                </figure>
              ))}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
