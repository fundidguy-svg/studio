import { cn } from "@/lib/utils";

const AuraIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
    className={cn(
      "h-16 w-16 stroke-current stroke-2 fill-transparent",
      className
    )}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <defs>
      <linearGradient id="aura-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{ stopColor: "hsl(var(--primary))" }} />
        <stop offset="100%" style={{ stopColor: "hsl(var(--accent))" }} />
      </linearGradient>
    </defs>
    <path d="M12 2 L2 22 L22 22 Z" stroke="url(#aura-gradient)"></path>
    <path d="M12 10 L7 20" stroke="url(#aura-gradient)" opacity="0.7"></path>
    <path d="M12 10 L17 20" stroke="url(#aura-gradient)" opacity="0.7"></path>
  </svg>
);

export default AuraIcon;
