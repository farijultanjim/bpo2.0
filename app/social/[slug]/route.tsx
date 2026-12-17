import { ImageResponse } from "next/og";

const headlines = {
  home: "Outsourcing with savings",
  services: "Freight, BPO & digital services",
  about: "The team behind your next shift",
  referrals: "Partner referral program",
  contact: "Let’s talk about your team",
};

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(headlines).map(slug => ({ slug }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const title = headlines[slug as keyof typeof headlines];
  if (!title) return new Response(null, { status: 404 });
  return new ImageResponse(
    <div style={{ background: "#18392f", color: "#f6f7ef", display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", height: "100%", padding: 72 }}>
      <div style={{ fontSize: 60, color: "#caf568", letterSpacing: -3 }}>NexG</div>
      <div style={{ fontSize: 102, letterSpacing: -5, lineHeight: 1.03, maxWidth: 940 }}>{title}</div>
      <div style={{ width: "100%", height: 8, background: "#caf568" }} />
    </div>,
    { width: 1200, height: 630 }
  );
}
