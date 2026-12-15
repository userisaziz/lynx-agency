export interface Faq {
  question: string;
  answer: string;
}

export const faqs: Faq[] = [
  { question: "Can I look at the designs before I commit?", answer: "Yes. All 25 are live on this page. Open any of them and scroll the whole design, on a phone as well as a laptop." },
  { question: "What does a build cost?", answer: "It depends on how much you want changed from the design you pick. Send us a short note about your business and we will come back with a price." },
  { question: "Do I have to write the text myself?", answer: "We need your words, but you do not have to arrive with them finished. Send what you have and we will tell you what is missing." },
  { question: "Will my site work on phones?", answer: "Yes. Every design is checked at 375px and 1440px, and the layout adapts rather than shrinking." },
  { question: "Can I change the colours and the font?", answer: "Yes. Each design keeps its colours and type in one place at the top of the file, so a change of palette takes minutes." },
  { question: "Who owns the site when it is done?", answer: "You do. The designs are MIT-licensed and the finished site is handed over to you, files included." },
];
