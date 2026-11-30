import { Button } from "@/components/ui/button";
import { Check, ArrowRight } from "lucide-react";
import nutritionistImage from "@/assets/nutritionist-about.jpg";

const benefits = [
  "Emagrecimento saudável e sustentável",
  "Ganho de massa muscular",
  "Melhora da disposição e energia",
  "Controle de doenças crônicas",
  "Reeducação alimentar completa",
  "Melhora da autoestima e bem-estar",
  "Qualidade de sono aprimorada",
];

const Benefits = () => {
  return (
    <section id="benefits" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative order-2 lg:order-1">
            <div className="relative rounded-2xl overflow-hidden shadow-xl">
              <img
                src={nutritionistImage}
                alt="Nutricionista profissional"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
            </div>
            {/* Floating Card */}
            <div className="absolute -bottom-6 -right-6 bg-card p-4 rounded-xl shadow-lg border border-border">
              <p className="text-sm text-foreground/60">Mais de</p>
              <p className="text-2xl font-bold text-primary">500+ vidas</p>
              <p className="text-sm text-foreground/60">transformadas</p>
            </div>
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-6">
              Seja o maior aliado do{" "}
              <span className="text-primary">seu corpo</span>
            </h2>
            <p className="text-foreground/70 mb-8 text-lg">
              Com nossos planos personalizados, você conquista muito mais do que
              números na balança. Conquiste uma vida mais saudável e equilibrada.
            </p>

            <ul className="space-y-4 mb-8">
              {benefits.map((benefit, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="h-4 w-4 text-primary" />
                  </div>
                  <span className="text-foreground/80">{benefit}</span>
                </li>
              ))}
            </ul>

            <Button size="lg" asChild>
              <a
                href="https://wa.me/5531999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                Conhecer Todos os Benefícios
                <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Benefits;
