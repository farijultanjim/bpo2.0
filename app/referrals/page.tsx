import type { Metadata } from "next";
import { ReferralHero } from "@/components/referrals/ReferralHero";
import { ReferAndEarn } from "@/components/referrals/ReferAndEarn";
import { ReferralBenefits } from "@/components/referrals/ReferralBenefits";
import { ReferralProcess } from "@/components/referrals/ReferralProcess";
import { ReferralFaq } from "@/components/referrals/ReferralFaq";
import { ReferralApplication } from "@/components/referrals/ReferralApplication";

export const metadata: Metadata = {
  title: "Partner Referrals | NexG",
  description: "Introduce a business that needs freight or BPO support to NexG. Learn how the referral program works and when qualifying positions earn recurring rewards.",
};

export default function ReferralsPage() {
  return (
    <main>
      <ReferralHero />
      <ReferAndEarn />
      <ReferralBenefits />
      <ReferralProcess />
      <ReferralFaq />
      <ReferralApplication />
    </main>
  );
}
