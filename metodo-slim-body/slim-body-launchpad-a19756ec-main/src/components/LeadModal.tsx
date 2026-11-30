import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import LeadForm from "./LeadForm";

interface LeadModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const LeadModal = ({ open, onOpenChange }: LeadModalProps) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl text-foreground">
            Entre no Grupo de Espera
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Preencha seus dados para garantir sua vaga no Método Corpo Slim.
          </DialogDescription>
        </DialogHeader>
        <LeadForm
          buttonLabel="Enviar"
          onSuccess={() => onOpenChange(false)}
        />
      </DialogContent>
    </Dialog>
  );
};

export default LeadModal;
