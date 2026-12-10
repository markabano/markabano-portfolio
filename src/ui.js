// Shared styles and animations used across the site.
// Change a value here and every section updates.

export const glass =
  "bg-white/[0.03] backdrop-blur-md border border-white/10 shadow-lg";

export const card = `rounded-4xl p-6 ${glass}`;

export const chip =
  "rounded-full border border-white/15 bg-white/10 px-3 py-1 text-sm text-gray-200";

export const btnPrimary =
  "inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-tl from-red-500 to-orange-300 px-5 py-2.5 font-semibold text-white shadow-lg transition hover:brightness-110";

export const btnSecondary =
  "inline-flex items-center justify-center gap-2 rounded-2xl border border-white/20 bg-white/5 px-5 py-2.5 font-semibold text-gray-100 transition-colors hover:border-orange-400/40 hover:bg-white/10";

export const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay },
  viewport: { once: true },
});
