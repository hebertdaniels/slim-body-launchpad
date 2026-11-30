import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Benefits from "@/components/Benefits";
import Pricing from "@/components/Pricing";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>NutriVida - Nutrição, Saúde e Compromisso | Nutricionista BH</title>
        <meta
          name="description"
          content="Atendimento nutricional individualizado e completo em Belo Horizonte. Transforme sua saúde com planos alimentares personalizados. Agende sua consulta!"
        />
        <meta
          name="keywords"
          content="nutricionista, nutrição, saúde, emagrecimento, reeducação alimentar, Belo Horizonte, plano alimentar"
        />
      </Helmet>
      
      <div className="min-h-screen bg-background">
        <Navbar />
        <main>
          <Hero />
          <Features />
          <Benefits />
          <Pricing />
          <Testimonials />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
