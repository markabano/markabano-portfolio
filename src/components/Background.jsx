const grid = {
  backgroundImage:
    "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)",
  backgroundSize: "64px 64px",
  maskImage:
    "radial-gradient(ellipse 80% 60% at 50% 0%, black 30%, transparent 100%)",
  WebkitMaskImage:
    "radial-gradient(ellipse 80% 60% at 50% 0%, black 30%, transparent 100%)",
};

function Background() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#0a0a0b]"
    >
      {/* Faint grid that fades out toward the bottom */}
      <div className="absolute inset-0" style={grid} />

      {/* Soft brand glows */}
      <div className="absolute -top-48 left-1/2 h-[480px] w-[900px] max-w-[150vw] -translate-x-1/2 rounded-full bg-orange-500/15 blur-[120px]" />
      <div className="absolute -bottom-56 -right-32 h-[420px] w-[520px] rounded-full bg-red-600/10 blur-[120px]" />
      <div className="absolute top-1/2 -left-40 h-[360px] w-[420px] rounded-full bg-orange-400/5 blur-[120px]" />
    </div>
  );
}

export default Background;
