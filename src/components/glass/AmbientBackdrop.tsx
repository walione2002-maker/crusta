"use client";

export function AmbientBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden select-none"
    >
      {/* Top-right Seared Crust Amber glow — pure gradient falloff (no costly mobile blur pass) */}
      <div
        className="animate-ember-a absolute -top-[22vh] -right-[16vw] h-[78vh] w-[80vw] sm:w-[68vw] rounded-full opacity-[0.22] [data-theme='light']:opacity-[0.16]"
        style={{
          background:
            "radial-gradient(circle at center, rgba(255,107,26,0.72) 0%, rgba(245,166,35,0.28) 38%, rgba(255,107,26,0.06) 58%, transparent 72%)",
        }}
      />
      {/* Mid-left Molten Cheddar & Deep Ember Crimson glow */}
      <div
        className="animate-ember-b absolute top-[32vh] -left-[22vw] h-[72vh] w-[76vw] sm:w-[64vw] rounded-full opacity-[0.18] [data-theme='light']:opacity-[0.13]"
        style={{
          background:
            "radial-gradient(circle at center, rgba(200,62,43,0.68) 0%, rgba(245,166,35,0.24) 40%, rgba(200,62,43,0.05) 60%, transparent 74%)",
        }}
      />
      {/* Lower-right subtle warm studio glow */}
      <div
        className="animate-ember-a absolute -bottom-[24vh] right-[4vw] h-[64vh] w-[68vw] sm:w-[58vw] rounded-full opacity-[0.15]"
        style={{
          background:
            "radial-gradient(circle at center, rgba(245,166,35,0.62) 0%, rgba(255,107,26,0.22) 42%, transparent 72%)",
        }}
      />
    </div>
  );
}
