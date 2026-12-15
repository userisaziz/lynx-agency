export interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface MotionKit {
  live: boolean;
  box(element: Element): Box;
  set(element: HTMLElement, vars: Record<string, string | number>): void;
  measure(fn: () => void): void;
  scene(id: string, fn: () => void): void;
  track(element: HTMLElement, start: string, end: string, fn: (progress: number) => void): void;
  wheel: { stop(): void; start(): void };
}

declare global {
  interface Window {
    motionKit: MotionKit;
  }
}

const SPLIT_SHEET =
  '[data-8b-split=lines]>.line{display:block;overflow:clip;padding-block:.12em;margin-block:-.12em}' +
  '[data-8b-split=lines]>.line:not(:last-child){margin-bottom:0}' +
  '[data-8b-split=lines]>.line+.line{margin-top:-.24em}' +
  '.line+.line>.line__in{text-indent:0}' +
  ':where(h1,h2,h3,h4,h5,h6,p,div,blockquote,figcaption,dd,dt):where([data-8b-split="lines"]:has(>.line)){display:flow-root}' +
  '.line__in{display:block}' +
  '.kit-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}';

const OFF_SHEET = '[data-8b-off],[data-8b-off]::before,[data-8b-off]::after{animation-play-state:paused!important}';

const adopt = (css: string) => {
  const sheet = new CSSStyleSheet();
  sheet.replaceSync(css);
  document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
};

export function startMotionKit(): MotionKit {
  const live = document.documentElement.hasAttribute('data-8b-live');
  const measures = new Set<() => void>();
  let queued = false;

  const run = (fn: () => void) => {
    try {
      fn();
    } catch (error) {
      console.error('[motion-kit] measure failed', error);
    }
  };

  const remeasure = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      measures.forEach(run);
    });
  };

  const kit: MotionKit = {
    live,
    box(element) {
      if (!(element instanceof HTMLElement)) {
        const r = element.getBoundingClientRect();
        return { x: r.left + scrollX, y: r.top + scrollY, w: r.width, h: r.height };
      }
      let x = 0;
      let y = 0;
      let node: HTMLElement | null = element;
      while (node) {
        x += node.offsetLeft;
        y += node.offsetTop;
        node = node.offsetParent as HTMLElement | null;
      }
      return { x, y, w: element.offsetWidth, h: element.offsetHeight };
    },
    set(element, vars) {
      for (const [name, value] of Object.entries(vars)) element.style.setProperty(name, String(value));
    },
    measure(fn) {
      if (!live) return;
      measures.add(fn);
      run(fn);
    },
    scene(id, fn) {
      if (!live) return;
      try {
        fn();
      } catch (error) {
        console.error(`[motion-kit] scene ${id} failed; motion is switched off`, error);
        document.documentElement.removeAttribute('data-8b-live');
      }
    },
    track() {},
    wheel: { stop() {}, start() {} },
  };

  window.motionKit = kit;
  if (!live) return kit;

  const number = () =>
    document.querySelectorAll<HTMLElement>('[data-8b-items]').forEach(group => {
      let items: HTMLElement[];
      try {
        items = [...group.querySelectorAll<HTMLElement>(group.getAttribute('data-8b-items')!)];
      } catch {
        return;
      }
      items.forEach((item, index) => {
        item.style.setProperty('--i', String(index));
        item.style.setProperty('--n', String(items.length));
      });
    });
  number();
  measures.add(number);
  new ResizeObserver(remeasure).observe(document.body);
  document.fonts.ready.then(remeasure);
  addEventListener('load', remeasure);

  if (matchMedia('(pointer: fine)').matches) {
    let target = scrollY;
    let current = scrollY;
    let last = 0;
    let running = false;
    let paused = false;

    const inner = (node: EventTarget | null, dy: number) => {
      for (
        let el = node as HTMLElement | null;
        el && el !== document.body && el !== document.documentElement;
        el = el.parentElement
      ) {
        if (!/(auto|scroll)/.test(getComputedStyle(el).overflowY) || el.scrollHeight <= el.clientHeight) continue;
        if (dy > 0 ? el.scrollTop + el.clientHeight < el.scrollHeight - 1 : el.scrollTop > 0) return true;
      }
      return false;
    };

    const step = (now: number) => {
      current += (target - current) * (1 - Math.exp(-5.3 * Math.min(0.05, (now - last) / 1000)));
      last = now;
      if (Math.abs(target - current) < 0.5) current = target;
      scrollTo({ top: current, behavior: 'instant' });
      if (current !== target) requestAnimationFrame(step);
      else running = false;
    };

    addEventListener(
      'wheel',
      event => {
        if (paused || event.ctrlKey || Math.abs(event.deltaX) > Math.abs(event.deltaY) || inner(event.target, event.deltaY)) return;
        event.preventDefault();
        if (!running) target = current = scrollY;
        const unit = event.deltaMode === 1 ? 40 : event.deltaMode === 2 ? innerHeight : 1;
        target = Math.max(0, Math.min(document.documentElement.scrollHeight - innerHeight, target + event.deltaY * unit * 0.95));
        if (!running) {
          running = true;
          last = performance.now();
          requestAnimationFrame(step);
        }
      },
      { passive: false },
    );

    kit.wheel = {
      stop() {
        paused = true;
      },
      start() {
        paused = false;
      },
    };
  }

  {
    const at = (element: Element) => {
      const own = parseFloat(element.getAttribute('data-8b-enter') ?? '');
      return own >= 0 && own <= 100 ? own / 100 : 0.88;
    };
    let pending = [...document.querySelectorAll<HTMLElement>('[data-8b-motion]')].map(element => ({
      element,
      y: 0,
      at: at(element),
    }));
    let revealQueued = false;
    const check = () => {
      revealQueued = false;
      pending = pending.filter(item => {
        if (item.y > scrollY + innerHeight * item.at) return true;
        item.element.classList.add('is-in');
        return false;
      });
    };
    const queue = () => {
      if (!revealQueued) {
        revealQueued = true;
        requestAnimationFrame(check);
      }
    };
    kit.measure(() => {
      pending.forEach(item => {
        item.y = kit.box(item.element).y;
      });
      queue();
    });
    addEventListener('scroll', queue, { passive: true });
  }

  {
    adopt(SPLIT_SHEET);
    const sources = new WeakMap<Element, string>();
    const widths = new WeakMap<Element, number>();
    const graphemes = (text: string) =>
      [...new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(text)].map(part => part.segment);
    const span = (className: string, text?: string) => {
      const element = document.createElement('span');
      element.className = className;
      if (text != null) element.textContent = text;
      return element;
    };

    const split = (element: HTMLElement) => {
      const mode = element.getAttribute('data-8b-split');
      const again = sources.has(element);
      if (again) element.innerHTML = sources.get(element)!;
      else sources.set(element, element.innerHTML);

      const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
      const texts: Text[] = [];
      while (walker.nextNode()) texts.push(walker.currentNode as Text);

      let index = 0;
      for (const node of texts) {
        const fragment = document.createDocumentFragment();
        for (const piece of node.data.split(/(\s+)/)) {
          if (!piece) continue;
          if (/^\s+$/.test(piece)) {
            fragment.append(piece);
            continue;
          }
          const word = span('w');
          if (mode === 'chars') {
            word.setAttribute('aria-hidden', 'true');
            for (const character of graphemes(piece)) {
              const c = span('c', character);
              c.style.setProperty('--i', String(index++));
              word.append(c);
            }
          } else {
            word.textContent = piece;
            if (mode === 'words') word.style.setProperty('--i', String(index++));
          }
          fragment.append(word);
        }
        node.replaceWith(fragment);
      }

      if (mode === 'chars') element.append(span('kit-sr', element.textContent!.replace(/\s+/g, ' ').trim()));

      if (mode === 'lines') {
        const lines: ChildNode[][] = [];
        let top: number | null = null;
        for (const child of [...element.childNodes]) {
          const probe = child.nodeType === 1 ? (child as Element) : null;
          if (probe) {
            const at = probe.getBoundingClientRect().top;
            if (top === null || Math.abs(at - top) > 2) {
              lines.push([]);
              top = at;
            }
          }
          if (!lines.length) lines.push([]);
          lines[lines.length - 1].push(child);
        }
        lines.forEach((nodes, i) => {
          const line = span('line');
          const lineIn = span('line__in');
          line.style.setProperty('--i', String(i));
          nodes[0].before(line);
          lineIn.append(...nodes);
          line.append(lineIn);
        });
        index = lines.length;
        widths.set(element, element.clientWidth);
      }

      element.style.setProperty('--n', String(index));
      if (again) {
        element.getAnimations({ subtree: true }).forEach(animation => {
          if (animation.timeline === document.timeline) {
            try {
              animation.finish();
            } catch {
              /* an animation without a finite end cannot be finished */
            }
          }
        });
      }
    };

    const pending: HTMLElement[] = [];
    let busy = false;
    const drain = () => {
      if (busy) return;
      const element = pending.shift();
      if (!element) return;
      busy = true;
      setTimeout(() => {
        try {
          split(element);
        } catch (error) {
          console.error('[motion-kit] split failed', error);
        }
        busy = false;
        drain();
      }, 0);
    };

    const near = new IntersectionObserver(
      entries =>
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          near.unobserve(entry.target);
          pending.push(entry.target as HTMLElement);
          drain();
        }),
      { rootMargin: '100% 0px' },
    );
    document.fonts.ready.then(() =>
      document.querySelectorAll<HTMLElement>('[data-8b-split]').forEach(element => near.observe(element)),
    );
    kit.measure(() =>
      document.querySelectorAll<HTMLElement>('[data-8b-split="lines"]').forEach(element => {
        if (sources.has(element) && widths.get(element) !== element.clientWidth) {
          pending.push(element);
          drain();
        }
      }),
    );
  }

  {
    adopt(OFF_SHEET);
    const seen = new Set<Element>();
    const loops = new Map<Element, Element>();
    const watch = new IntersectionObserver(entries => {
      entries.forEach(entry => (entry.isIntersecting ? seen.add(entry.target) : seen.delete(entry.target)));
      loops.forEach((section, element) => element.toggleAttribute('data-8b-off', !seen.has(element) && !seen.has(section)));
    });
    const scan = () =>
      document.getAnimations().forEach(animation => {
        const effect = animation.effect as (AnimationEffect & { target: Element | null }) | null;
        const element = effect?.target ?? null;
        if (!element || loops.has(element) || effect!.getTiming().iterations !== Infinity || animation.timeline !== document.timeline) return;
        const section = element.closest('section,header,footer') || element;
        loops.set(element, section);
        watch.observe(element);
        watch.observe(section);
      });
    scan();
    addEventListener('load', scan);
    document.addEventListener('animationstart', scan, true);
  }

  {
    const named: Record<string, number> = { top: 0, center: 0.5, bottom: 1 };
    const point = (text: string) => text.trim().split(/\s+/).map(word => named[word] ?? parseFloat(word) / 100);
    kit.track = (element, start, end, fn) => {
      const [s0, v0] = point(start);
      const [s1, v1] = point(end);
      let trackQueued = false;
      const runTrack = () => {
        trackQueued = false;
        const box = element.getBoundingClientRect();
        const vh = innerHeight;
        const d0 = box.top + box.height * s0 - vh * v0;
        const d1 = box.top + box.height * s1 - vh * v1;
        fn(d1 === d0 ? (d0 <= 0 ? 1 : 0) : Math.min(1, Math.max(0, -d0 / (d1 - d0))));
      };
      addEventListener(
        'scroll',
        () => {
          if (!trackQueued) {
            trackQueued = true;
            requestAnimationFrame(runTrack);
          }
        },
        { passive: true },
      );
      kit.measure(runTrack);
    };
  }

  return kit;
}
