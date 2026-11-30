import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import type { Cta } from "@/lib/cta";
import LeadForm from "./LeadForm";

interface LeadModalProps {
  cta: Cta;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const LeadModal = ({ cta, open, onOpenChange }: LeadModalProps) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl text-foreground">
            {cta.label}
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Preencha seus dados para continuar a conversa no WhatsApp.
          </DialogDescription>
        </DialogHeader>
        <LeadForm
          cta={{ ...cta, label: "Enviar" }}
          onSuccess={() => onOpenChange(false)}
        />
      </DialogContent>
    </Dialog>
  );
};

export default LeadModal;
