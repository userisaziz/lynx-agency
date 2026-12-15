import type { MotionKit } from './kit';

export function startScenes(kit: MotionKit) {
  kit.scene('industries', () => {
    const section = document.getElementById('industries')!;
    const track = section.querySelector<HTMLElement>('.ind__track')!;
    const lifts = [...section.querySelectorAll<HTMLElement>('.ind__lift')];
    let distance = 0;
    let centres: number[] = [];

    kit.measure(() => {
      distance = Math.max(0, track.scrollWidth - document.documentElement.clientWidth);
      centres = lifts.map(lift => lift.offsetLeft + lift.offsetWidth / 2);
      kit.set(section, { '--ind-distance': distance + 'px' });
    });

    kit.track(section, 'top 0%', 'bottom 100%', () => {
      const length = Math.max(1, distance * 1.15);
      const travelled = Math.min(1, Math.max(0, -section.getBoundingClientRect().top / length));
      const shift = -distance * travelled;
      const height = Math.min(54, innerHeight * 0.06);
      const envelope = Math.sin(Math.PI * travelled);
      lifts.forEach((lift, i) => {
        const offset = centres[i] + shift - innerWidth / 2;
        const calm = Math.min(1, Math.max(0, (Math.abs(offset) - innerWidth * 0.1) / (innerWidth * 0.25)));
        const phase = (offset / innerWidth) * Math.PI * 2.2 - travelled * Math.PI * 1.5;
        lift.style.transform = `translateY(${Math.sin(phase) * height * envelope * calm}px) rotate(${Math.cos(phase) * 2.4 * envelope * calm}deg)`;
      });
    });
  });

  kit.scene('included', () => {
    const section = document.getElementById('included')!;
    const stage = section.querySelector<HTMLElement>('.inc__stage')!;
    const frame = section.querySelector<HTMLElement>('.inc__window')!;
    const [lineA, lineB] = section.querySelectorAll<HTMLElement>('.inc__line');
    const centreShift = (line: HTMLElement) =>
      frame.offsetLeft + frame.offsetWidth / 2 - (line.offsetLeft + line.offsetWidth / 2);

    kit.measure(() => {
      const size = parseFloat(getComputedStyle(lineA).fontSize);
      const width = frame.offsetWidth;
      const height = frame.offsetHeight;
      const chipW = Math.min(width * 0.8, size * 2.6);
      const chipH = Math.min(height * 0.8, size * 1.04);
      kit.set(section, {
        '--inc-stage-h': stage.offsetHeight + 'px',
        '--inc-chip-x': (width - chipW) / 2 + 'px',
        '--inc-chip-y': (height - chipH) / 2 + 'px',
        '--inc-a-x': centreShift(lineA) + 'px',
        '--inc-b-x': centreShift(lineB) + 'px',
      });
    });
  });
}
