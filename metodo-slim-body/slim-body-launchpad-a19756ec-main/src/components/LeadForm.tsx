import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";

const leadSchema = z.object({
  nome: z
    .string()
    .trim()
    .min(2, { message: "Nome é obrigatório" })
    .max(100, { message: "Nome deve ter no máximo 100 caracteres" }),
  email: z
    .string()
    .trim()
    .email({ message: "E-mail inválido" })
    .max(255, { message: "E-mail deve ter no máximo 255 caracteres" }),
  telefone: z
    .string()
    .trim()
    .regex(/^\(?\d{2}\)?\s?\d{4,5}-?\d{4}$/, {
      message: "Telefone inválido. Use o formato (31) 99999-9999",
    }),
});

type LeadFormValues = z.infer<typeof leadSchema>;

interface LeadFormProps {
  buttonLabel?: string;
  onSuccess?: () => void;
}

const LeadForm = ({
  buttonLabel = "Participar grupo de espera",
  onSuccess,
}: LeadFormProps) => {
  const form = useForm<LeadFormValues>({
    resolver: zodResolver(leadSchema),
    defaultValues: {
      nome: "",
      email: "",
      telefone: "",
    },
  });

  const onSubmit = (data: LeadFormValues) => {
    const message = `Olá, meu nome é ${data.nome} e gostaria de preencher uma vaga no grupo de espera do Método Corpo Slim\nNome: ${data.nome}\nE-mail: ${data.email}\nTelefone: ${data.telefone}`;
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/5531982874131?text=${encodedMessage}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    onSuccess?.();
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex w-full flex-col gap-3"
        aria-label="Formulário de captação de leads"
      >
        <FormField
          control={form.control}
          name="nome"
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <Input
                  placeholder="Seu nome completo"
                  aria-label="Nome completo"
                  className="h-12 rounded-lg border-input bg-background text-foreground placeholder:text-muted-foreground"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <Input
                  type="email"
                  placeholder="Seu melhor e-mail"
                  aria-label="E-mail"
                  className="h-12 rounded-lg border-input bg-background text-foreground placeholder:text-muted-foreground"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="telefone"
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <Input
                  type="tel"
                  placeholder="Telefone com DDD (31) 99999-9999"
                  aria-label="Telefone com DDD"
                  className="h-12 rounded-lg border-input bg-background text-foreground placeholder:text-muted-foreground"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button
          type="submit"
          size="lg"
          className="mt-2 h-14 w-full rounded-lg bg-accent text-lg font-bold text-accent-foreground shadow-lg transition-all hover:bg-accent/90 hover:shadow-xl"
        >
          {buttonLabel}
        </Button>
      </form>
    </Form>
  );
};

export default LeadForm;
