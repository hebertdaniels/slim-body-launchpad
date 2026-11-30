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
          <div className="flex w-full max-w-md flex-col items-center text-center md:items-end md:text-right">
            <h1
              id="hero-title"
              className="mb-4 text-[2.5rem] font-light leading-none tracking-tight text-foreground md:text-[3.5rem] lg:text-[4.5rem]"
            >
              Método<br />
              <span className="text-primary">Corpo Slim</span>
            </h1>
            <p className="mb-3 text-justify text-lg leading-relaxed text-muted-foreground md:text-xl">
              Emagreça com <strong className="text-foreground">estratégia, acompanhamento e um plano pensado para a sua vida.</strong>
            </p>
            <p className="mb-4 text-justify text-base text-muted-foreground">
              Se você sente que já tentou várias dietas, começou animada e depois
              perdeu o ritmo… você não está sozinha. A maioria das pessoas não falha
              porque falta força de vontade — elas falham porque nunca tiveram um
              plano claro, estratégico e acompanhado.
            </p>
            <p className="mb-8 text-base text-muted-foreground">
              Vagas limitadas — garanta a sua inscrição!
            </p>

            <div className="w-full max-w-md">
              <LeadForm />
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
