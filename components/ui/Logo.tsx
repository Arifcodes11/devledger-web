import { cn } from "@/lib/utils";

/**
 * DevLedger round mark: a burnt-orange seal with a ledger "D" and
 * entry ticks. Matches app/icon.svg (the favicon shown in the URL bar).
 */
export const LogoMark = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 64 64"
    role="img"
    aria-label="DevLedger logo"
    className={cn("h-9 w-9 shrink-0", className)}
  >
    <circle cx="32" cy="32" r="30" className="fill-primary" />
    <circle
      cx="32"
      cy="32"
      r="29"
      fill="none"
      stroke="#f7ead9"
      strokeOpacity="0.35"
      strokeWidth="1.5"
    />
    <path
      d="M24 18h9.5c7.2 0 12.5 5.9 12.5 14s-5.3 14-12.5 14H24V18zm5 4.6v18.8h4.2c4.6 0 7.8-3.9 7.8-9.4s-3.2-9.4-7.8-9.4H29z"
      fill="#faf3e6"
    />
    <rect x="17" y="24" width="3.4" height="2.4" rx="1.2" fill="#f3c39b" />
    <rect x="17" y="30.8" width="3.4" height="2.4" rx="1.2" fill="#f3c39b" />
    <rect x="17" y="37.6" width="3.4" height="2.4" rx="1.2" fill="#f3c39b" />
  </svg>
);

export const Logo = ({
  className,
  markClassName,
}: {
  className?: string;
  markClassName?: string;
}) => (
  <span className={cn("inline-flex items-center gap-2.5", className)}>
    <LogoMark className={markClassName} />
    <span className="font-display text-[1.65rem] leading-none font-semibold tracking-tight">
      Dev<span className="text-primary">Ledger</span>
    </span>
  </span>
);
