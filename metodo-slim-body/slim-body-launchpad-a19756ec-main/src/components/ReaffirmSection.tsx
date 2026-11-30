import { useState, useRef } from "react";
import { Brain, Dumbbell, MessageCircle, Play, Salad, Sun, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CTA_METODO } from "@/lib/cta";
import LeadModal from "./LeadModal";

const pilares = [
  {
    icon: Salad,
    title: "Nutrição estratégica",
    text: "plano alimentar individualizado de acordo com seus objetivos.",
  },
  {
    icon: Dumbbell,
    title: "Composição corporal",
    text: "estratégias voltadas à redução de gordura e preservação ou desenvolvimento de massa muscular.",
  },
  {
    icon: Brain,
    title: "Comportamento alimentar",
    text: "construção de uma relação mais consciente com a alimentação.",
  },
  {
    icon: Users,
    title: "Acompanhamento",
    text: "suporte profissional e ajustes de estratégia durante o processo.",
  },
];

const ReaffirmSection = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handlePlay = () => {
    videoRef.current?.play();
    setPlaying(true);
  };

  return (
    <section
      id="metodo"
      aria-labelledby="reaffirm-title"
      className="bg-[hsl(168_45%_15%)] pb-36 pt-16 text-white md:pb-40 md:pt-24">
      <div className="mx-auto max-w-5xl px-4 md:px-8">
        <div className="mb-12 text-center">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-amber-300 px-5 py-2 text-sm font-bold uppercase tracking-wider text-[hsl(168_45%_12%)]">
            <Sun className="h-5 w-5" aria-hidden="true" />
            Edição de Verão
          </p>
          <h2
            id="reaffirm-title"
            className="text-4xl font-bold leading-tight md:text-6xl">
            Método <span className="text-amber-300">Corpo Slim</span>
          </h2>
        </div>

        <div className="mb-14 flex flex-col items-stretch gap-10 md:flex-row md:gap-14">
          <div className="w-full space-y-5 text-lg leading-relaxed text-white/85 md:w-1/2">
            <p>
              O Método Corpo Slim foi desenvolvido por mim com o objetivo de
              proporcionar uma transformação física eficiente, estratégica e
              individualizada.
            </p>
            <p>
              Uma metodologia que combina nutrição personalizada, acompanhamento
              profissional e estratégias de comportamento alimentar para otimizar
              os resultados e ajudar você a conquistar o físico que deseja.
            </p>
            <p>
              A edição de Verão foi pensada especialmente para quem deseja
              intensificar sua evolução e chegar ao verão com mais{" "}
              <strong className="text-white">definição, disposição e confiança.</strong>
            </p>
          </div>

          {/* Video with play overlay */}
          <div className="relative h-80 w-full overflow-hidden rounded-2xl shadow-2xl md:h-auto md:min-h-[24rem] md:w-1/2">
            <video
              ref={videoRef}
              src="/videos/metodo_corpo_slim.mp4"
              poster="/images/capa_metodo_corpo_slim.jpg"
              className="absolute inset-0 h-full w-full object-cover"
              controls={playing}
              playsInline
              preload="metadata"
              aria-label="Vídeo sobre o Método Corpo Slim" />

            {!playing && (
              <button
                onClick={handlePlay}
                className="absolute inset-0 z-20 flex items-center justify-center"
                aria-label="Reproduzir vídeo">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent/90 text-accent-foreground shadow-lg transition-transform hover:scale-110">
                  <Play className="ml-1 h-7 w-7" fill="currentColor" />
                </div>
              </button>
            )}
          </div>
        </div>

        <h3 className="mb-6 text-center text-2xl font-bold">Os pilares do método:</h3>
        <ul className="mb-12 grid gap-4 sm:grid-cols-2">
          {pilares.map(({ icon: Icon, title, text }) => (
            <li
              key={title}
              className="flex gap-4 rounded-2xl border border-white/15 bg-white/5 p-6">
              <Icon className="mt-0.5 h-6 w-6 flex-shrink-0 text-amber-300" aria-hidden="true" />
              <p className="leading-relaxed text-white/85">
                <strong className="text-white">{title}:</strong> {text}
              </p>
            </li>
          ))}
        </ul>

        <div className="text-center">
          <Button
            size="lg"
            onClick={() => setModalOpen(true)}
            className="h-auto min-h-14 max-w-full gap-3 whitespace-normal rounded-xl bg-accent px-6 py-3 text-lg font-bold uppercase leading-tight text-accent-foreground shadow-lg transition-all hover:bg-accent/90 hover:shadow-xl md:px-10">
            <MessageCircle className="h-5 w-5" />
            {CTA_METODO.label}
          </Button>
        </div>
      </div>

      <LeadModal cta={CTA_METODO} open={modalOpen} onOpenChange={setModalOpen} />
    </section>
  );
};

export default ReaffirmSection;
