type Testimonial = {
  id: string;
  quote: string;
  name: string;
  role: string;
  company: string;
  initials: string;
  image: string;
  fan: {
    /** Multiplier relative to card width/height so fanned deck scales with screen size */
    xFactor: number;
    yFactor: number;
    rotate: number;
    zIndex: number;
  };
};

export const testimonials: Testimonial[] = [
  {
    id: "payglobal",
    quote:
      "NexG transitioned our entire night-shift tracking team in less than three weeks. Accuracy is up 18% and FTE cost dropped by over 60%.",
    name: "Elena Rostova",
    role: "VP of Operations",
    company: "PayGlobal",
    initials: "ER",
    image: "/images/people/elena-reed.webp",
    fan: { xFactor: -0.62, yFactor: -0.06, rotate: -7.5, zIndex: 2 },
  },
  {
    id: "strata",
    quote:
      "Our local dispatchers were burning out handling overnight carrier calls. NexG stepped in seamlessly and integrated directly with our McLeod TMS.",
    name: "Marcus Vance",
    role: "Director of Logistics",
    company: "Strata",
    initials: "MV",
    image: "/images/people/daniel-cho.webp",
    fan: { xFactor: 0, yFactor: -0.15, rotate: -1.5, zIndex: 1 },
  },
  {
    id: "carepulse",
    quote:
      /* "The data security protocols and ISO-compliant offshore setup gave our compliance board total confidence. " + */
      "Their documentation standards are immaculate.",
    name: "Dr. Aris Thorne",
    role: "COO",
    company: "CarePulse Logistics",
    initials: "AT",
    image: "/images/people/maya-thompson.webp",
    fan: { xFactor: 0.62, yFactor: -0.08, rotate: 6.5, zIndex: 2 },
  },
  {
    id: "livespot",
    quote:
      "We scaled from 4 to 28 dedicated ocean import specialists during peak shipping season without any hiring lag or internal overhead.",
    name: "Sarah Jenkins",
    role: "Head of Freight",
    company: "LiveSpot",
    initials: "SJ",
    image: "/images/people/grace-lim.webp",
    fan: { xFactor: -0.3, yFactor: 0.22, rotate: 3.5, zIndex: 4 },
  },
  {
    id: "omnicorp",
    quote:
      "Aligned to our local time zone with zero communication friction. They operate directly in our tools and feel like our own core team sitting next to us.",
    name: "David Chen",
    role: "Managing Director",
    company: "OmniCorp",
    initials: "DC",
    image: "/images/people/tom-brennan.webp",
    fan: { xFactor: 0.3, yFactor: 0.25, rotate: -4, zIndex: 5 },
  },
];
