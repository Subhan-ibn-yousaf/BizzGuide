export function AmbientBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background">
      <div className="absolute -left-32 top-0 h-[420px] w-[420px] rounded-full bg-white/[0.02] blur-[100px] animate-pulse-glow" />
      <div
        className="absolute -right-24 top-[30%] h-[380px] w-[380px] rounded-full blur-[90px] animate-pulse-glow [animation-delay:2s]"
        style={{ background: "color-mix(in srgb, var(--accent) 5%, transparent)" }}
      />
      <div className="ui-grid-lines grid-fade absolute inset-0 opacity-[0.05]" style={{ backgroundSize: "72px 72px" }} />
      <div className="noise-overlay absolute inset-0" />
    </div>
  );
}