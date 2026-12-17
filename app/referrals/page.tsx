import { pageMetadata } from "@/app/lib/seo";
import { ReferralHero } from "@/components/referrals/ReferralHero";
import { ReferAndEarn } from "@/components/referrals/ReferAndEarn";
import { ReferralBenefits } from "@/components/referrals/ReferralBenefits";
import { ReferralProcess } from "@/components/referrals/ReferralProcess";
import { ReferralFaq } from "@/components/referrals/ReferralFaq";
import { ReferralApplication } from "@/components/referrals/ReferralApplication";

export const metadata = pageMetadata("/referrals");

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
