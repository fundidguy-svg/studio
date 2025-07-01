import AuraIcon from "@/components/aura-icon";

export default function SplashScreen() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center bg-background animate-in fade-in duration-1000">
      <div className="flex flex-col items-center gap-4">
        <AuraIcon className="h-24 w-24 animate-pulse-glow" />
        <h1 className="text-3xl font-bold tracking-tighter text-foreground font-headline">
          Aura Browser
        </h1>
        <p className="text-muted-foreground">Crafting your digital sanctuary...</p>
      </div>
    </div>
  );
}
