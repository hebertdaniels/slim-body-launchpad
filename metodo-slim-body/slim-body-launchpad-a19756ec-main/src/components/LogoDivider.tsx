import LogoSVG from "./LogoSVG";

const LogoDivider = () => {
  return (
    <div className="relative z-10 flex justify-center -mt-[5rem] -mb-[5rem] pointer-events-none">
      <div className="flex h-[10.5rem] w-[10.5rem] items-center justify-center rounded-full bg-background shadow-lg border border-border pointer-events-auto p-3 text-primary">
        <LogoSVG className="h-[7.5rem] w-[7.5rem]" />
      </div>
    </div>
  );
};

export default LogoDivider;
