import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Phone, Mail, MapPin, Clock, Instagram, MessageCircle } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-primary/5">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
            Vamos <span className="text-primary">conversar</span>?
          </h2>
          <p className="text-foreground/70 max-w-2xl mx-auto">
            Entre em contato e agende sua consulta. Estou aqui para ajudar você
            a conquistar uma vida mais saudável.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Contact Info */}
          <div className="space-y-6">
            <Card className="bg-card border-border">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">
                      WhatsApp
                    </h3>
                    <p className="text-foreground/70">(31) 99999-9999</p>
                    <p className="text-sm text-foreground/60 mt-1">
                      Resposta em até 24 horas
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">E-mail</h3>
                    <p className="text-foreground/70">contato@nutrivida.com.br</p>
                    <p className="text-sm text-foreground/60 mt-1">
                      Para dúvidas e informações
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">
                      Localização
                    </h3>
                    <p className="text-foreground/70">
                      Belo Horizonte, MG
                    </p>
                    <p className="text-sm text-foreground/60 mt-1">
                      Atendimento presencial e online
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Clock className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">
                      Horário de Atendimento
                    </h3>
                    <p className="text-foreground/70">
                      Segunda a Sexta: 8h às 18h
                    </p>
                    <p className="text-foreground/70">Sábado: 8h às 12h</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* CTA Card */}
          <Card className="bg-primary text-primary-foreground h-fit">
            <CardContent className="p-8">
              <h3 className="text-2xl font-serif font-bold mb-4">
                Pronta para transformar sua saúde?
              </h3>
              <p className="opacity-90 mb-6">
                Agende sua consulta agora e dê o primeiro passo para uma vida
                mais saudável e equilibrada. Atendimento personalizado e
                humanizado.
              </p>
              <div className="space-y-4">
                <Button
                  size="lg"
                  variant="secondary"
                  className="w-full bg-card text-foreground hover:bg-card/90"
                  asChild
                >
                  <a
                    href="https://wa.me/5531999999999"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="h-5 w-5" />
                    Agendar pelo WhatsApp
                  </a>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
                  asChild
                >
                  <a
                    href="https://instagram.com/nutrivida"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2"
                  >
                    <Instagram className="h-5 w-5" />
                    Siga no Instagram
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;
