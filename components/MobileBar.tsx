const iconProps = {
  width: 18,
  height: 18,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export default function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-3 border-t border-navy/10 bg-white shadow-[0_-4px_20px_-8px_rgba(10,37,64,0.18)] lg:hidden">
      <a
        href="tel:+19375547159"
        className="flex flex-col items-center gap-1 py-2.5 text-xs font-semibold text-navy"
      >
        <svg {...iconProps} aria-hidden>
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z" />
        </svg>
        Call
      </a>
      <a
        href="sms:+19375547159"
        className="flex flex-col items-center gap-1 border-x border-navy/10 py-2.5 text-xs font-semibold text-navy"
      >
        <svg {...iconProps} aria-hidden>
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z" />
        </svg>
        Text
      </a>
      <a
        href="#quote"
        className="flex flex-col items-center gap-1 bg-gold py-2.5 text-xs font-bold text-white"
      >
        <svg {...iconProps} aria-hidden>
          <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />
        </svg>
        Free Quote
      </a>
    </div>
  );
}
