import { useState, useRef } from "react";
import { Play } from "lucide-react";

const ReaffirmSection = () => {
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
      className="bg-background py-16 md:py-[128px] pb-[120px]">
      
      <div className="mx-auto flex max-w-5xl flex-col-reverse items-stretch gap-10 px-4 md:flex-row md:gap-16 md:px-8">
          {/* Left column - text */}
          <div className="w-full md:w-1/2 md:self-start md:text-right">
            <h2
              id="reaffirm-title"
              className="mb-6 text-3xl font-bold leading-tight text-foreground md:text-4xl">
              
              O que você vai encontrar no<br />
              <span className="text-primary">Método Corpo Slim</span>
            </h2>
            <p className="mb-4 text-justify text-lg leading-relaxed text-muted-foreground">
              Ao participar do método, você terá acesso a um{" "}
              <strong className="text-foreground">processo nutricional estruturado</strong>{" "}
              que vai muito além de uma simples dieta.
            </p>
            <ul className="w-full space-y-3 text-justify text-base text-muted-foreground" aria-label="O que está incluso">
              <li className="flex items-start gap-2">
                <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-primary" aria-hidden="true" />
                Plano alimentar personalizado para sua rotina e objetivos
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-primary" aria-hidden="true" />
                Estratégia nutricional para emagrecimento real e sustentável
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-primary" aria-hidden="true" />
                Acompanhamento profissional durante todo o processo
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-primary" aria-hidden="true" />
                Educação alimentar para manter os resultados
              </li>
            </ul>
          </div>

          {/* Right column - video with play overlay */}
          <div className="relative w-full overflow-hidden rounded-2xl md:w-1/2 md:self-stretch">
            <div className="absolute -inset-4 rounded-3xl bg-accent/10 blur-2xl" aria-hidden="true" />
            <div className="relative z-10 h-80 md:absolute md:inset-0 md:h-auto">
              <video
                ref={videoRef}
                src="/videos/metodo_corpo_slim.mov"
                className="h-full w-full rounded-2xl object-cover shadow-2xl"
                controls={playing}
                playsInline
                preload="metadata"
                aria-label="Vídeo sobre o Método Corpo Slim" />
            </div>
            
            {!playing &&
            <button
              onClick={handlePlay}
              className="absolute inset-0 z-20 flex items-center justify-center"
              aria-label="Reproduzir vídeo">
              
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent/90 text-accent-foreground shadow-lg transition-transform hover:scale-110">
                  <Play className="h-7 w-7 ml-1" fill="currentColor" />
                </div>
              </button>
            }
          </div>
      </div>
    </section>);

};

export default ReaffirmSection;