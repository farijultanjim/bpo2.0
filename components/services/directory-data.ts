import { serviceCategories, web3CommunityManagement } from "@/app/lib/services";

type Category = (typeof serviceCategories)[number];

export const categoryMedia = {
  "freight-logistics": { label: "Freight & logistics", image: "/images/bpo/freight.webp" },
  "business-process-outsourcing": { label: "Business operations", image: "/images/bpo/customer-service.webp" },
  "specialized-back-office": { label: "Specialized back office", image: "/images/services-preview/property-preservation.webp" },
  "digital-product-engineering": { label: "Digital engineering", image: "/images/services-preview/digital-product.webp" },
  "brand-creative-marketing": { label: "Brand & creative", image: "/images/services-preview/brand-creative.webp" },
} satisfies Record<Category["id"], { label: string; image: string }>;

export const serviceDescriptions: Record<Category["services"][number], string> = {
  "Air & Ocean Freight Operations": "Keep bookings, pre-alerts, shipment milestones and delivery updates together in one freight file.",
  "Import & Export Support": "Prepare shipment documents, follow up on missing information and coordinate handoffs between origin and destination teams.",
  "Dispatch Operations": "Plan loads, tender them to carriers and track each delivery through proof of delivery and invoice reconciliation.",
  "Trucking Operations": "Support quotations, truck bookings, delivery updates and carrier settlement. Flag exceptions while the load is still moving.",
  "Control Tower & Key Account Management (KAM)": "Give account teams a shared view of rates, bookings, shipment exceptions and billing across their customers.",
  "Customer Service & Call Center": "Handle inbound calls and messages, answer routine questions and route exceptions to the right person with the conversation attached.",
  "CRM Operations": "Keep contact and account records current, log customer interactions and maintain the follow-up queue in your CRM.",
  "Finance & Accounting": "Match invoices to supporting documents, reconcile payments and keep your team’s billing records up to date.",
  "HR & Talent Acquisition": "Coordinate candidate sourcing, screening, interviews and onboarding alongside your internal hiring team.",
  "Property Preservation Support": "Coordinate field work orders, review photo documentation and follow up with vendors so property teams can track each job through completion.",
  "Procurement Support": "Organize supplier quotes, track purchase orders and follow up on delivery dates and outstanding documents.",
  "UI/UX Design": "Map user journeys, prototype key interactions and design interfaces that carry a product from early concept into development.",
  "Web Development": "Build responsive websites and web applications around the workflows, integrations and content your users need.",
  "Mobile App Development": "Design and develop mobile experiences around the tasks people need to complete on the go.",
  "Game Development": "Take gameplay concepts through prototyping, interactive development and testing.",
  [web3CommunityManagement.title]: "Run community channels, coordinate launches and build relationships with members and partners across the Web3 ecosystem.",
  "Brand Strategy & Identity": "Define how your brand speaks, looks and shows up across touchpoints, from positioning to a usable visual identity.",
  "Creative Design": "Produce campaign graphics, presentations and digital assets that work together across channels.",
  "Marketing Operations": "Coordinate campaign calendars, prepare assets for publishing and track performance across your marketing channels.",
};
