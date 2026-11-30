import { CTA_CONSULTA } from "@/lib/cta";
import LeadForm from "./LeadForm";

const HeroSection = () => {
  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="relative overflow-hidden bg-background"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 md:px-8 md:py-20 lg:py-24">
        {/* Main row: centered, height driven by left column */}
        <div className="mx-auto flex flex-col-reverse gap-8 md:flex-row md:items-stretch md:justify-center md:gap-8">
          {/* Left column - max-w-3xl, determines row height */}
          <div className="flex w-full max-w-md flex-col items-center self-center text-center md:items-end md:self-auto md:text-right">
            <h1
              id="hero-title"
              className="mb-6 text-[2.5rem] font-light leading-none tracking-tight text-foreground md:text-[3rem] lg:text-[4rem]"
            >
              Camila Matos
              <span className="mt-2 block text-[0.6em] text-primary">Nutricionista</span>
            </h1>
            <p className="mb-4 text-lg leading-relaxed text-muted-foreground">
              Sou <strong className="text-foreground">Camila Matos</strong>,
              nutricionista esportiva, especializada em emagrecimento e
              comportamento alimentar. Meu trabalho é ajudar pessoas a
              transformarem sua composição corporal por meio de estratégias
              nutricionais individualizadas, respeitando seus objetivos, sua
              rotina e suas necessidades.
            </p>
            <p className="mb-8 text-lg leading-relaxed text-muted-foreground">
              Acredito em uma nutrição estratégica, eficiente e alinhada a
              resultados reais.
            </p>

            <div className="w-full max-w-md">
              <LeadForm cta={CTA_CONSULTA} />
            </div>
          </div>

          {/* Right column - overflow hidden acts as mask, same height as left */}
          <div className="relative mx-auto h-80 w-full max-w-sm overflow-hidden rounded-2xl md:mx-0 md:h-auto">
            <div className="absolute -inset-4 rounded-3xl bg-primary/10 blur-2xl" aria-hidden="true" />
            <img
              src="/images/nutri_camila_matos.jpg"
              alt="Nutricionista Camila Matos - Especialista em emagrecimento saudável"
              className="relative z-10 h-full w-full rounded-2xl object-cover object-center md:object-top shadow-2xl"
              loading="eager"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
