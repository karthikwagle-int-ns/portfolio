const base =
  "inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition duration-300 active:scale-[0.97]";

export const button = {
  primary: `${base} bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-glow hover:-translate-y-0.5 hover:brightness-110`,
  secondary: `${base} glass hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/10`,
  disabled: `${base} border border-dashed border-white/15 text-muted/70`,
};

export const iconButton =
  "glass inline-flex size-10 items-center justify-center rounded-full transition duration-300 hover:-translate-y-0.5 hover:border-accent/60 hover:text-accent";

export const chip =
  "rounded-full border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-zinc-300";
