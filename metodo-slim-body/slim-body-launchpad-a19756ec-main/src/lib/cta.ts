// Textos dos botões e respectivas mensagens enviadas ao WhatsApp.
export interface Cta {
  label: string;
  message: string;
}

export const CTA_CONSULTA: Cta = {
  label: "Marque sua consulta",
  message: "Quero saber mais sobre sua consulta.",
};

export const CTA_PLANOS: Cta = {
  label: "Conheça os planos",
  message: "Quero saber mais sobre os planos.",
};

export const CTA_METODO: Cta = {
  label: "Fazer parte do Método Corpo Slim",
  message: "Tenho interesse no Método Corpo Slim.",
};

const WHATSAPP_NUMBER = "5531982874131";

export const whatsappUrl = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
