import TopBar from "@/components/TopBar";
import HeroSection from "@/components/HeroSection";
import ShowcaseSection from "@/components/ShowcaseSection";
import ReaffirmSection from "@/components/ReaffirmSection";
import LogoDivider from "@/components/LogoDivider";
import ReaffirmSectionAlt from "@/components/ReaffirmSectionAlt";
import FooterSection from "@/components/FooterSection";
import ThemeToggle from "@/components/ThemeToggle";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <TopBar />
      <main role="main">
        <HeroSection />
        <ShowcaseSection />
        <ReaffirmSection />
        <LogoDivider />
        <ReaffirmSectionAlt />
      </main>
      <FooterSection />
      <ThemeToggle />
    </div>
  );
};

export default Index;
