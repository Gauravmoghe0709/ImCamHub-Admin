import HeroSection from "../components/HomePage/HeroSection";
import PlatformSection from "../components/HomePage/PlatformSection";
import ProblemSolutionSection from "../components/HomePage/ProblemSolutionSection";
import ProblemSolutionComparison from "../components/HomePage/ProblemSolutionComparison";
import FeatureCards from "../components/HomePage/FeatureCards";
import CaseManagementSection from "../components/HomePage/CaseManagementSection";
import CaseManagementCards from "../components/HomePage/CaseManagementCards";
import CoreModulesSection from "../components/HomePage/CoreModulesSection";
import CoreModuleCards from "../components/HomePage/CoreModuleCards";
import WhyImcamHubSection from "../components/HomePage/WhyImcamHubSection";
import WhyImcamHubCards from "../components/HomePage/WhyImcamHubCards";
import FaqSection from "../components/HomePage/FaqSection";
import FaqItems from "../components/HomePage/FaqItems";
import FaqCtaCard from "../components/HomePage/FaqCtaCard";
import DemoCTA from "../components/HomePage/DemoCTA";

const Homepage = () => {
  return (
    <div>
      <HeroSection />
      <PlatformSection />
      <ProblemSolutionSection />
      <ProblemSolutionComparison />
      <FeatureCards />
      <CaseManagementSection />
      <CaseManagementCards />
      <CoreModulesSection />
      <CoreModuleCards />
      <WhyImcamHubSection />
      <WhyImcamHubCards />
      <FaqSection />
      <FaqItems />
      <FaqCtaCard />
      <DemoCTA />
    </div>
  );
};

export default Homepage;