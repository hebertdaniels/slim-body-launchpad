import { Instagram, Phone, Mail, Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <h3 className="text-2xl font-serif font-bold mb-4">NutriVida</h3>
            <p className="text-background/70 mb-4 max-w-md">
              Nutrição, saúde e compromisso. Transformando vidas através de uma
              alimentação saudável e equilibrada.
            </p>
            <div className="flex gap-4">
              <a
                href="https://instagram.com/nutrivida"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://wa.me/5531999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors"
                aria-label="WhatsApp"
              >
                <Phone className="h-5 w-5" />
              </a>
              <a
                href="mailto:contato@nutrivida.com.br"
                className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors"
                aria-label="E-mail"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold mb-4">Links Rápidos</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="#hero"
                  className="text-background/70 hover:text-primary transition-colors"
                >
                  Início
                </a>
              </li>
              <li>
                <a
                  href="#features"
                  className="text-background/70 hover:text-primary transition-colors"
                >
                  Serviços
                </a>
              </li>
              <li>
                <a
                  href="#benefits"
                  className="text-background/70 hover:text-primary transition-colors"
                >
                  Benefícios
                </a>
              </li>
              <li>
                <a
                  href="#pricing"
                  className="text-background/70 hover:text-primary transition-colors"
                >
                  Planos
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="text-background/70 hover:text-primary transition-colors"
                >
                  Contato
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contato</h4>
            <ul className="space-y-2 text-background/70">
              <li>(31) 99999-9999</li>
              <li>contato@nutrivida.com.br</li>
              <li>Belo Horizonte, MG</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/10 mt-8 pt-8 text-center">
          <p className="text-background/60 text-sm flex items-center justify-center gap-1">
            © {new Date().getFullYear()} NutriVida. Feito com{" "}
            <Heart className="h-4 w-4 text-primary fill-primary" /> para sua
            saúde.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
