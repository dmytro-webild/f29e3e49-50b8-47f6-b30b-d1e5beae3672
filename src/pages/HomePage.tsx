import HeroLivingTree from "@/components/sections/hero/HeroLivingTree";
import LivingTreeShowcase from "@/components/sections/artwork/LivingTreeShowcase";
import PricingMembership from "@/components/sections/pricing/PricingMembership";
import HeirloomStudio from "@/components/sections/studio/HeirloomStudio";
import LegacyFaq from "@/components/sections/faq/LegacyFaq";
import LegacyEnquiryForm from "@/components/sections/contact/LegacyEnquiryForm";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div id="hero" data-section="hero">
        <HeroLivingTree />
      </div>
      <div id="tree-artwork" data-section="tree-artwork">
        <LivingTreeShowcase />
      </div>
      <div id="pricing" data-section="pricing">
        <PricingMembership />
      </div>
      <div id="studio" data-section="studio">
        <HeirloomStudio />
      </div>
      <div id="faq" data-section="faq">
        <LegacyFaq />
      </div>
      <div id="contact" data-section="contact">
        <LegacyEnquiryForm />
      </div>
    </div>
  );
}
