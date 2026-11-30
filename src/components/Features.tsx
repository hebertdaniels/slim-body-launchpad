import { Card, CardContent } from "@/components/ui/card";
import { Apple, Heart, Shield, Salad, Activity, Users } from "lucide-react";

const features = [
  {
    icon: Apple,
    title: "Nutrição Personalizada",
    description:
      "Planos alimentares individualizados, considerando suas preferências, rotina e objetivos específicos.",
  },
  {
    icon: Heart,
    title: "Saúde Integral",
    description:
      "Abordagem holística que considera não apenas a alimentação, mas seu bem-estar físico e emocional.",
  },
  {
    icon: Shield,
    title: "Compromisso Total",
    description:
      "Acompanhamento contínuo e suporte dedicado em cada etapa da sua jornada nutricional.",
  },
  {
    icon: Salad,
    title: "Receitas Saudáveis",
    description:
      "Receba receitas práticas e deliciosas adaptadas ao seu plano alimentar e rotina.",
  },
  {
    icon: Activity,
    title: "Monitoramento",
    description:
      "Acompanhamento de evolução com análises regulares e ajustes conforme necessário.",
  },
  {
    icon: Users,
    title: "Suporte Exclusivo",
    description:
      "Acesso direto via WhatsApp para tirar dúvidas e receber orientações quando precisar.",
  },
];

const Features = () => {
  return (
    <section id="features" className="py-20 bg-accent">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
            Por que escolher a <span className="text-primary">NutriVida</span>?
          </h2>
          <p className="text-foreground/70 max-w-2xl mx-auto">
            Oferecemos um atendimento diferenciado, focado em você e nos seus
            objetivos de saúde e qualidade de vida.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="group bg-card hover:shadow-lg transition-all duration-300 border-border hover:border-primary/30"
            >
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-foreground/70 leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
