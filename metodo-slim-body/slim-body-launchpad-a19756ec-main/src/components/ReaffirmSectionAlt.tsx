const ReaffirmSectionAlt = () => {
  return (
    <section
      id="para-quem"
      aria-labelledby="reaffirm-alt-title"
      className="bg-secondary py-16 md:py-[128px]">
      
      <div className="mx-auto flex max-w-5xl flex-col-reverse items-stretch gap-10 px-4 md:flex-row md:gap-16 md:px-8">
        {/* Left - Photo (masked by text height on desktop) */}
        <div className="relative w-full overflow-hidden rounded-2xl md:w-1/2 md:self-stretch">
          <div className="absolute -inset-4 hidden rounded-3xl bg-primary/10 blur-2xl md:block" aria-hidden="true" />
          <div className="relative z-10 md:absolute md:inset-0">
            <img
              src="/images/nutri_foto2.jpg"
              alt="Nutricionista Camila Matos com paciente"
              className="w-full rounded-2xl object-cover shadow-2xl md:h-full"
              loading="lazy"
              width={384}
              height={576} />
          </div>
        </div>

        {/* Right - Text */}
        <div className="w-full md:w-1/2 md:self-start">
          <h2
            id="reaffirm-alt-title"
            className="mb-6 pt-12 text-3xl font-bold leading-tight text-foreground md:pt-12 md:text-4xl lg:pt-0">
            
            Para quem é o{" "}
            <span className="text-primary">Método Corpo Slim?</span>
          </h2>
          <p className="mb-4 text-lg leading-relaxed text-muted-foreground">
            Esse método é para pessoas que querem emagrecer com orientação
            profissional e já cansaram de dietas que não funcionam.
          </p>
          <ul className="mb-4 space-y-3 text-base text-muted-foreground" aria-label="Para quem é o método">
            <li className="flex items-start gap-2">
              <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-primary" aria-hidden="true" />
              Já tentaram dietas várias vezes e não conseguiram manter
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-primary" aria-hidden="true" />
              Querem um método mais estratégico e realista
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-primary" aria-hidden="true" />
              Desejam aprender a se alimentar melhor sem radicalismo
            </li>
          </ul>
          <p className="text-base text-muted-foreground">
            Se você sente que precisa de direcionamento, estratégia e
            acompanhamento, o Corpo Slim pode ser o{" "}
            <strong className="text-foreground">ponto de virada</strong> que faltava.
          </p>
        </div>
      </div>
    </section>);

};

export default ReaffirmSectionAlt;