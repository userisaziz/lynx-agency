import { useEffect, useRef } from 'react';
import { ArrowLink } from './ArrowLink';
import { Button } from './Button';

const photo = (id: string, width: number) =>
  `https://images.unsplash.com/${id}?ixlib=rb-4.1.0&auto=format&fit=crop&w=${width}&q=60`;

const CHIPS = [photo('photo-1565105155105-c0ad37142d8e', 110), photo('photo-1723471729529-d26411c7a2f6', 110), photo('photo-1693849480741-ba208e584742', 110)];

export function Opening() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = ref.current;
    if (!section || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => section.classList.toggle('is-away', !entry.isIntersecting));
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="opening" className="op" data-8b-section="opening" ref={ref}>
      <div className="op__frame">
        <div className="op__stage">
          <div className="op__photo">
            <div className="op__intro">
              <div className="op__zoom">
                <div className="op__drift">
                  <img
                    src={photo('photo-1786748947427-696995c74157', 2000)}
                    alt="The harbour at dusk: two boats moored inside the breakwater, its red light lit at the end"
                    width={2000}
                    height={1125}
                    fetchPriority="high"
                  />
                </div>
              </div>
            </div>
            <div className="op__shade" />
            <div className="op__deep" />
          </div>
        </div>

        <div className="op__second">
          <h1 className="m-text-6 op__statement">
            Pick one of twenty-five finished designs{' '}
            <span className="op__keep">
              <span className="op__chip op__chip--1">
                <img src={CHIPS[0]} alt="" width={360} height={144} />
              </span>
              ,
            </span>{' '}
            send us your words and photographs{' '}
            <span className="op__keep">
              <span className="op__chip op__chip--2">
                <img src={CHIPS[1]} alt="" width={360} height={144} />
              </span>
              ,
            </span>{' '}
            and we will launch a site you own{' '}
            <span className="op__keep">
              <span className="op__chip op__chip--3">
                <img src={CHIPS[2]} alt="" width={360} height={144} />
              </span>
              .
            </span>
          </h1>
          <div className="op__actions">
            <Button href="#templates">Browse the templates</Button>
          </div>
          <div className="op__facts">
            <div className="op__stat">
              <span className="m-text-4">25</span>
              <p className="m-text-5">ready-made designs</p>
            </div>
            <p className="m-text">Every design is a single HTML file with no build step, MIT-licensed and yours to keep.</p>
            <ArrowLink href="#included">See what is included</ArrowLink>
          </div>
        </div>
      </div>
    </section>
  );
}
