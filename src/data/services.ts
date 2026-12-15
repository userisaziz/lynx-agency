export interface Service {
  flip: boolean;
  offsets: Record<string, string>;
  title: string;
  line: string;
  facts: { label: string; value: string }[];
  scopeTitle: string;
  scopeNote: string;
  linkHref: string;
  linkLabel: string;
  photos: { src: string; alt: string }[];
}

export const services: Service[] = [
  {
    flip: false,
    offsets: {"--svc-div-card-translate-from":"-94%","--svc-figure-photo-translate-from":"-67%","--svc-figure-photo-translate-2-from":"-40%","--svc-div-card-translate-from-m":"-52%","--svc-figure-photo-translate-from-m":"-38%","--svc-figure-photo-translate-2-from-m":"-24%"},
    title: "Template build",
    line: "Pick one of the 25 designs, send your text, logo and photographs, and we fit them into it. You get a finished site, live, with nothing left for you to assemble.",
    facts: [{ label: "You send", value: "Text, logo and photographs" }, { label: "You get", value: "A finished, live site" }],
    scopeTitle: "One page",
    scopeNote: "a single file, no build step",
    linkHref: "#templates",
    linkLabel: "Browse the templates",
    photos: [
      { src: "https://images.unsplash.com/photo-1575328514791-2e51500c5779?ixlib=rb-4.1.0&auto=format&fit=crop&w=580&q=60", alt: "A wooden launch with a white canopy, full of passengers" },
      { src: "https://images.unsplash.com/photo-1588346540031-bb06f709ddb9?ixlib=rb-4.1.0&auto=format&fit=crop&w=440&q=60", alt: "Masts and flags of the fishing fleet crowded along the quay" },
    ],
  },
  {
    flip: true,
    offsets: {"--svc-div-card-translate-from":"94%","--svc-figure-photo-translate-from":"40%","--svc-figure-photo-translate-2-from":"67%","--svc-div-card-translate-from-m":"24%","--svc-figure-photo-translate-from-m":"38%","--svc-figure-photo-translate-2-from-m":"52%"},
    title: "Custom design",
    line: "When none of the 25 fits, we design from a blank page in the same spirit: light type, real photographs and motion that behaves itself.",
    facts: [{ label: "Starts from", value: "A blank page" }, { label: "Includes", value: "Design, build and review rounds" }],
    scopeTitle: "Bespoke",
    scopeNote: "built around your brand",
    linkHref: "#contact",
    linkLabel: "Tell us what you need",
    photos: [
      { src: "https://images.unsplash.com/photo-1670711226713-599750185024?ixlib=rb-4.1.0&auto=format&fit=crop&w=580&q=60", alt: "A varnished wooden ketch tied up along a pontoon" },
      { src: "https://images.unsplash.com/photo-1672729524875-5c9d8c5c732d?ixlib=rb-4.1.0&auto=format&fit=crop&w=590&q=60", alt: "Market stalls under umbrellas above boats moored at the steps" },
    ],
  },
  {
    flip: false,
    offsets: {"--svc-div-card-translate-from":"-94%","--svc-figure-photo-translate-from":"-67%","--svc-figure-photo-translate-2-from":"-40%","--svc-div-card-translate-from-m":"-52%","--svc-figure-photo-translate-from-m":"-38%","--svc-figure-photo-translate-2-from-m":"-24%"},
    title: "Launch and handover",
    line: "The last mile: the domain, the hosting and the deployment, so you are not left holding a folder of files and a login nobody explained.",
    facts: [{ label: "Covers", value: "Domain, hosting and deployment" }, { label: "Ends with", value: "A live site and the files behind it" }],
    scopeTitle: "Add-on",
    scopeNote: "available with any build",
    linkHref: "#contact",
    linkLabel: "Ask about hosting",
    photos: [
      { src: "https://images.unsplash.com/photo-1783809338564-675bb3fd277b?ixlib=rb-4.1.0&auto=format&fit=crop&w=580&q=60", alt: "A white excursion boat with a covered saloon at her berth" },
      { src: "https://images.unsplash.com/photo-1790875341884-eaf1cddaa836?ixlib=rb-4.1.0&auto=format&fit=crop&w=440&q=60", alt: "Small fishing boats resting on the harbour floor at low tide" },
    ],
  },
];
