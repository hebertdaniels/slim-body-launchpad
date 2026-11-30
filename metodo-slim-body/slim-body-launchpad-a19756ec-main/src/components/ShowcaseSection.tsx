import { useState, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CTA_PLANOS } from "@/lib/cta";
import LeadModal from "./LeadModal";

const images = [
  { src: "/images/emagrecimento_metodo_corpo_slim_01A.jpg", alt: "Antes - Resultado 1" },
  { src: "/images/emagrecimento_metodo_corpo_slim_01D.jpg", alt: "Depois - Resultado 1" },
  { src: "/images/emagrecimento_metodo_corpo_slim_02A.jpg", alt: "Antes - Resultado 2" },
  { src: "/images/emagrecimento_metodo_corpo_slim_02D.jpg", alt: "Depois - Resultado 2" },
  { src: "/images/emagrecimento_metodo_corpo_slim_03A.jpg", alt: "Antes - Resultado 3" },
  { src: "/images/emagrecimento_metodo_corpo_slim_03D.jpg", alt: "Depois - Resultado 3" },
  { src: "/images/emagrecimento_metodo_corpo_slim_04A.jpg", alt: "Antes - Resultado 4" },
  { src: "/images/emagrecimento_metodo_corpo_slim_04D.jpg", alt: "Depois - Resultado 4" },
  { src: "/images/emagrecimento_metodo_corpo_slim_05A.jpg", alt: "Antes - Resultado 5" },
  { src: "/images/emagrecimento_metodo_corpo_slim_05D.jpg", alt: "Depois - Resultado 5" },
];

const ShowcaseSection = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "start",
    slidesToScroll: 1,
  });

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <section
      id="resultados"
      aria-labelledby="showcase-title"
      className="bg-secondary py-16 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="mb-12 text-center">
          <h2
            id="showcase-title"
            className="mb-4 text-3xl font-bold text-foreground md:text-4xl"
          >
            Resultados que{" "}
            <span className="text-primary">transformam vidas</span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Veja resultados reais de pessoas que seguiram o Método Corpo Slim
            e conquistaram uma alimentação mais equilibrada, organizada e
            resultados que se mantêm no longo prazo.
          </p>
        </div>

        {/* Carousel */}
        <div className="relative mb-12">
          <div className="h-[450px] overflow-hidden" ref={emblaRef}>
            <div className="flex h-full gap-4">
              {images.map((img, index) => (
                <div
                  key={index}
                  className="h-full flex-shrink-0"
                >
                  <div className="h-full overflow-hidden rounded-2xl border border-border bg-card shadow-lg transition-transform hover:scale-[1.02]">
                    <img
                      src={img.src}
                      alt={img.alt}
                      className="h-full w-auto object-contain"
                      loading="lazy"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Nav buttons */}
          <button
            onClick={scrollPrev}
            className="absolute -left-2 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-background/90 shadow-md transition-colors hover:bg-primary hover:text-primary-foreground md:-left-5"
            aria-label="Slide anterior"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={scrollNext}
            className="absolute -right-2 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-background/90 shadow-md transition-colors hover:bg-primary hover:text-primary-foreground md:-right-5"
            aria-label="Próximo slide"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button
            size="lg"
            onClick={() => setModalOpen(true)}
            className="h-14 gap-3 rounded-xl bg-accent px-10 text-lg font-bold text-accent-foreground shadow-lg transition-all hover:bg-accent/90 hover:shadow-xl"
          >
            <MessageCircle className="h-5 w-5" />
            <span className="uppercase">{CTA_PLANOS.label}</span>
          </Button>
        </div>
      </div>

      <LeadModal cta={CTA_PLANOS} open={modalOpen} onOpenChange={setModalOpen} />
    </section>
  );
};

export default ShowcaseSection;
