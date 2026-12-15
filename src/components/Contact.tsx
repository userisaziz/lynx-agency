import type { FormEvent } from 'react';
import { EMAIL, PHONE } from '../data/contact';
import { Arrow } from './Arrow';

export function Contact() {
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const note = String(data.get('note') ?? '').trim();
    const subject = `Website enquiry from ${name}`;
    const body = `${note}\n\n${name}\n${email}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section id="contact" className="contact" data-8b-section="contact">
      <div className="contact__panel u-panel">
        <div className="contact__lead">
          <h2 className="m-text-2 contact__title" data-8b-motion="lines" data-8b-split="lines">
            Tell us what you are building
          </h2>
          <form className="contact__form" id="project-form" action={`mailto:${EMAIL}`} method="get" onSubmit={onSubmit}>
            <div className="m-field">
              <label className="m-field__label m-text-5" htmlFor="f-name">
                Your name
              </label>
              <span className="m-field__row">
                <input className="m-field__input" id="f-name" type="text" name="name" autoComplete="name" placeholder="Jane Okafor" required />
              </span>
            </div>
            <div className="m-field">
              <label className="m-field__label m-text-5" htmlFor="f-email">
                Your email
              </label>
              <span className="m-field__row">
                <input className="m-field__input" id="f-email" type="email" name="email" autoComplete="email" placeholder="you@example.com" required />
              </span>
            </div>
            <div className="m-field">
              <label className="m-field__label m-text-5" htmlFor="f-note">
                What you need
              </label>
              <span className="m-field__row">
                <input className="m-field__input" id="f-note" type="text" name="note" placeholder="A site for a small bakery, live by spring" required />
                <button className="m-icon" type="submit" aria-label="Send this by email">
                  <Arrow />
                </button>
              </span>
            </div>
          </form>
        </div>
        <div className="contact__cards" aria-hidden="true">
          <div className="contact__swing contact__swing--a">
            <figure className="contact__card m-photo">
              <img
                src="https://images.unsplash.com/photo-1634919688593-59a1fcaec50e?ixlib=rb-4.1.0&auto=format&fit=crop&w=600&q=60"
                alt=""
                width={600}
                height={750}
                loading="lazy"
              />
            </figure>
          </div>
          <div className="contact__swing contact__swing--b">
            <figure className="contact__card m-photo">
              <img
                src="https://images.unsplash.com/photo-1763815271717-e8d2db8e47f0?ixlib=rb-4.1.0&auto=format&fit=crop&w=600&q=60"
                alt=""
                width={600}
                height={750}
                loading="lazy"
              />
            </figure>
          </div>
        </div>
        <dl className="contact__details">
          <div>
            <dt className="m-text-5">Phone</dt>
            <dd className="m-text">
              <a href={`tel:${PHONE}`}>{PHONE}</a>
            </dd>
          </div>
          <div>
            <dt className="m-text-5">Email</dt>
            <dd className="m-text">
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </dd>
          </div>
          <div>
            <dt className="m-text-5">Library</dt>
            <dd className="m-text">25 ready-made designs</dd>
          </div>
          <div>
            <dt className="m-text-5">Licence</dt>
            <dd className="m-text">MIT, yours to keep</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
