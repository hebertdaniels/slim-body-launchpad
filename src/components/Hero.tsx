import { Button } from "@/components/ui/button";
import { ArrowRight, Leaf, Play } from "lucide-react";
import heroImage from "@/assets/hero-nutrition.jpg";
import { useState } from "react";

const Hero = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  // Substitua pelo ID do seu vídeo do YouTube
  const youtubeVideoId = "dQw4w9WgXcQ";

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-20 overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Nutrição saudável com vegetais e frutas frescas"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/85 to-background/70" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Leaf className="h-5 w-5 text-primary" />
              <span className="text-primary font-medium">Nutrição Personalizada</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-foreground mb-6 leading-tight">
              Nutrição, Saúde e{" "}
              <span className="text-primary">Compromisso</span>
            </h1>

            <p className="text-lg md:text-xl text-foreground/80 mb-8 leading-relaxed">
              Atendimento individualizado e completo para você aliar nutrição,
              saúde e bem-estar. Transforme sua relação com a alimentação e alcance
              seus objetivos de forma saudável.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" asChild>
                <a
                  href="https://wa.me/5531999999999"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  Conversar com a Nutri
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <a href="#pricing">Conhecer Planos</a>
              </Button>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 mt-12 pt-8 border-t border-border">
              <div>
                <p className="text-3xl font-bold text-primary">500+</p>
                <p className="text-foreground/60 text-sm">Pacientes atendidos</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-primary">8+</p>
                <p className="text-foreground/60 text-sm">Anos de experiência</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-primary">98%</p>
                <p className="text-foreground/60 text-sm">Satisfação</p>
              </div>
            </div>
          </div>

          {/* Right Column - Video */}
          <div className="hidden lg:block">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-card border border-border">
              {!isPlaying ? (
                <div className="relative aspect-video">
                  <img
                    src={`https://img.youtube.com/vi/${youtubeVideoId}/maxresdefault.jpg`}
                    alt="Vídeo de apresentação"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-foreground/20 flex items-center justify-center">
                    <button
                      onClick={() => setIsPlaying(true)}
                      className="w-20 h-20 rounded-full bg-primary flex items-center justify-center hover:bg-primary/90 transition-all hover:scale-110 shadow-lg"
                      aria-label="Reproduzir vídeo"
                    >
                      <Play className="h-8 w-8 text-primary-foreground ml-1" fill="currentColor" />
                    </button>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="text-card bg-card/90 backdrop-blur-sm px-4 py-2 rounded-lg text-sm font-medium text-foreground">
                      Conheça meu trabalho
                    </p>
                  </div>
                </div>
              ) : (
                <div className="aspect-video">
                  <iframe
                    width="100%"
                    height="100%"
                    src={`https://www.youtube.com/embed/${youtubeVideoId}?autoplay=1`}
                    title="Vídeo de apresentação"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
