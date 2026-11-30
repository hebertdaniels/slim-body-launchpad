import { Card, CardContent } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Maria Silva",
    role: "Paciente há 1 ano",
    content:
      "A NutriVida transformou minha relação com a comida. Perdi 15kg de forma saudável e sustentável, sem passar fome. Recomendo demais!",
    rating: 5,
  },
  {
    name: "Ana Paula Costa",
    role: "Paciente há 6 meses",
    content:
      "O acompanhamento é incrível! Sempre disponível para tirar dúvidas e ajustar o plano. Me sinto muito mais disposta e saudável.",
    rating: 5,
  },
  {
    name: "Juliana Santos",
    role: "Paciente há 8 meses",
    content:
      "Finalmente encontrei uma profissional que entende minhas necessidades. As receitas são deliciosas e práticas para o dia a dia.",
    rating: 5,
  },
];

const Testimonials = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
            O que nossas <span className="text-primary">pacientes</span> dizem
          </h2>
          <p className="text-foreground/70 max-w-2xl mx-auto">
            Histórias reais de transformação e conquistas
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="bg-card border-border hover:shadow-lg transition-all duration-300"
            >
              <CardContent className="p-6">
                <Quote className="h-8 w-8 text-primary/30 mb-4" />
                <p className="text-foreground/80 mb-6 leading-relaxed">
                  "{testimonial.content}"
                </p>
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-primary text-primary"
                    />
                  ))}
                </div>
                <div>
                  <p className="font-semibold text-foreground">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-foreground/60">{testimonial.role}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
