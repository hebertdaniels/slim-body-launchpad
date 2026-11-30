import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, X, Star } from "lucide-react";
import { cn } from "@/lib/utils";

const plans = [
  {
    name: "Plano Start",
    price: "R$ 197",
    period: "/mês",
    description: "Ideal para quem está começando",
    features: [
      { text: "Consulta inicial completa", included: true },
      { text: "Plano alimentar personalizado", included: true },
      { text: "1 retorno mensal", included: true },
      { text: "Suporte via WhatsApp", included: true },
      { text: "Lista de compras", included: true },
      { text: "Receitas exclusivas", included: false },
      { text: "Acompanhamento semanal", included: false },
    ],
    popular: false,
  },
  {
    name: "Plano Premium",
    price: "R$ 297",
    period: "/mês",
    description: "O mais escolhido pelas pacientes",
    features: [
      { text: "Consulta inicial completa", included: true },
      { text: "Plano alimentar personalizado", included: true },
      { text: "2 retornos mensais", included: true },
      { text: "Suporte via WhatsApp", included: true },
      { text: "Lista de compras", included: true },
      { text: "Receitas exclusivas", included: true },
      { text: "Acompanhamento semanal", included: false },
    ],
    popular: true,
  },
  {
    name: "Plano VIP",
    price: "R$ 497",
    period: "/mês",
    description: "Acompanhamento completo e intensivo",
    features: [
      { text: "Consulta inicial completa", included: true },
      { text: "Plano alimentar personalizado", included: true },
      { text: "Retornos ilimitados", included: true },
      { text: "Suporte via WhatsApp", included: true },
      { text: "Lista de compras", included: true },
      { text: "Receitas exclusivas", included: true },
      { text: "Acompanhamento semanal", included: true },
    ],
    popular: false,
  },
];

const Pricing = () => {
  return (
    <section id="pricing" className="py-20 bg-accent">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
            Planos e <span className="text-primary">Investimento</span>
          </h2>
          <p className="text-foreground/70 max-w-2xl mx-auto">
            Escolha o plano ideal para você e comece sua transformação hoje mesmo
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <Card
              key={index}
              className={cn(
                "relative bg-card border-border transition-all duration-300 hover:shadow-lg",
                plan.popular && "border-primary shadow-lg scale-105"
              )}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                    <Star className="h-3 w-3" />
                    Mais Popular
                  </span>
                </div>
              )}
              <CardHeader className="text-center pb-2">
                <CardTitle className="text-xl font-semibold text-foreground">
                  {plan.name}
                </CardTitle>
                <p className="text-foreground/60 text-sm">{plan.description}</p>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-primary">
                    {plan.price}
                  </span>
                  <span className="text-foreground/60">{plan.period}</span>
                </div>
              </CardHeader>
              <CardContent className="pt-4">
                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3">
                      {feature.included ? (
                        <Check className="h-5 w-5 text-primary flex-shrink-0" />
                      ) : (
                        <X className="h-5 w-5 text-muted flex-shrink-0" />
                      )}
                      <span
                        className={cn(
                          "text-sm",
                          feature.included
                            ? "text-foreground/80"
                            : "text-foreground/40"
                        )}
                      >
                        {feature.text}
                      </span>
                    </li>
                  ))}
                </ul>
                <Button
                  className="w-full"
                  variant={plan.popular ? "default" : "outline"}
                  asChild
                >
                  <a
                    href="https://wa.me/5531999999999"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Escolher {plan.name.split(" ")[1]}
                  </a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
