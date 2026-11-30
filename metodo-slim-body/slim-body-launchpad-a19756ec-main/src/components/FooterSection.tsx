import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CTA_METODO } from "@/lib/cta";
import LeadModal from "./LeadModal";
import LogoSVG from "./LogoSVG";

const FooterSection = () => {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <footer className="bg-background py-16 md:py-24" role="contentinfo">
      <div className="mx-auto max-w-5xl px-4 md:px-8">
        {/* CTA Card */}
        <Card className="mb-12 border-primary/20 bg-card shadow-2xl">
          <CardContent className="p-8 text-center md:p-12">
            <h2 className="mb-3 text-3xl font-bold text-foreground md:text-4xl">
              Garanta sua vaga no{" "}
              <span className="text-primary">Método Corpo Slim</span>
            </h2>
            <p className="mb-2 text-lg text-muted-foreground">
              Vagas limitadas para garantir qualidade no acompanhamento.
            </p>
            <p className="mb-8 text-base text-muted-foreground">
              Cada participante recebe atenção individual dentro do processo.
              Faça sua inscrição e inicie seu processo de transformação com
              orientação profissional. ✨ Seu próximo capítulo pode começar agora.
            </p>
            <Button
              size="lg"
              onClick={() => setModalOpen(true)}
              className="h-auto min-h-14 max-w-full gap-3 whitespace-normal rounded-xl bg-accent px-6 py-3 text-lg font-bold uppercase leading-tight text-accent-foreground shadow-lg transition-all hover:bg-accent/90 hover:shadow-xl md:px-10"
            >
              <MessageCircle className="h-5 w-5" />
              {CTA_METODO.label}
            </Button>
          </CardContent>
        </Card>

        {/* Logo */}
        <div className="mb-8 flex justify-center text-primary">
          <LogoSVG className="h-20 w-auto md:h-24" />
        </div>

        {/* LGPD + Copyright */}
        <div className="text-center">
          <p className="mx-auto max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">
            Atenção: Nós não compartilharemos seu contato com terceiros. O
            tratamento de dados nesta empresa acontece em conformidade com a Lei
            Geral de Proteção de Dados (LGPD). Seus dados estão seguros.
          </p>
          <p className="mt-4 text-sm text-muted-foreground">
            Copyright © 2026 – Camila Matos | Todos os direitos reservados.
          </p>
        </div>
      </div>

      <LeadModal cta={CTA_METODO} open={modalOpen} onOpenChange={setModalOpen} />
    </footer>
  );
};

export default FooterSection;
