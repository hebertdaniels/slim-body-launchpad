import { CalendarDays } from "lucide-react";

const TopBar = () => {
  return (
    <div className="sticky top-0 z-50 w-full bg-primary py-2.5 text-center" role="banner">
      <p className="flex items-center justify-center gap-2 text-sm font-semibold tracking-wide text-primary-foreground md:text-base">
        <CalendarDays className="h-4 w-4" aria-hidden="true" />
        <span>Abertura das vagas: 20/04!</span>
      </p>
    </div>);

};

export default TopBar;