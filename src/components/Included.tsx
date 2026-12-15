import { notes } from '../data/included';

export function Included() {
  return (
    <section id="included" className="inc-sec" data-8b-section="included">
      <div className="inc__panel u-panel">
        <div className="inc__room">
          <div className="inc__stage">
            <h2 className="m-text-2 inc__title">
              <span className="inc__line inc__line--a">Everything you need</span>
              <span className="inc__window m-photo" aria-hidden="true">
                <img
                  src="https://images.unsplash.com/photo-1575328517132-d7f6d028ee4a?ixlib=rb-4.1.0&auto=format&fit=crop&w=1800&q=60"
                  alt=""
                  width={1800}
                  height={1200}
                  loading="lazy"
                />
              </span>
              <span className="inc__line inc__line--b">is already built in</span>
            </h2>
          </div>
        </div>
        <ul className="inc__notes">
          {notes.map(note => (
            <li key={note.title}>
              <h3 className="m-text-4">{note.title}</h3>
              <p className="m-text-7">{note.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
