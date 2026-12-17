import type { Metadata } from "next";

export const siteUrl = new URL(process.env.SITE_URL || "https://nexggs.com").origin;
export const pages = {
  "/": {
    title: "Freight & Logistics Outsourcing and BPO | NexG",
    description: "Extend your freight desk with 24/7 dispatch, shipment tracking, and customer support. NexG also builds digital products and manages back-office operations.",
  },
  "/about": {
    title: "About NexG | Freight, Logistics & BPO",
    description: "Meet the people behind NexG’s 24/7 freight and BPO teams. See how we take over a shift, train specialists, and compare offshore costs with local hiring.",
  },
  "/services": {
    title: "Freight, BPO, Engineering & Creative Services | NexG",
    description: "Explore NexG’s freight and logistics outsourcing, business process outsourcing, specialized back-office support, digital engineering, and creative services.",
  },
  "/referrals": {
    title: "Partner Referrals | NexG",
    description: "Introduce a business that needs freight or BPO support to NexG. Learn how the referral program works and when qualifying positions earn recurring rewards.",
  },
  "/contact": {
    title: "Contact NexG | Discuss Your Team or Project",
    description: "Have a shift to cover or a product to launch? Tell NexG about your freight, BPO, engineering, or design needs and the hours you need covered.",
  },
};

export function pageMetadata(path: keyof typeof pages): Metadata {
  const { title, description } = pages[path];
  const url = new URL(path, siteUrl);
  const image = new URL("/social/" + (path.slice(1) || "home"), siteUrl);
  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website", siteName: "NexG", title, description, url,
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
