export interface Note {
  title: string;
  text: string;
}

export const notes: Note[] = [
  { title: "Works on every screen", text: "Each design is built for phones first and scales up to a wide desktop without a second layout to maintain." },
  { title: "No build step", text: "Every design is a single HTML file. There is nothing to install, nothing to compile and nothing to update." },
  { title: "Motion that behaves", text: "Scroll animation is written in CSS and switches itself off for visitors who ask for reduced motion." },
  { title: "Yours to keep", text: "The designs are MIT-licensed, so the finished site is yours: no lock-in and no monthly licence." },
];
