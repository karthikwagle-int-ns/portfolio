// CSS-only so the floating shapes never cost main-thread time.
const orbs = [
  { className: "-left-40 -top-32 size-[34rem]", color: "rgb(124 58 237 / 0.22)", delay: "0s" },
  { className: "-right-48 top-1/3 size-[30rem]", color: "rgb(236 72 153 / 0.13)", delay: "-6s" },
  { className: "-bottom-48 left-1/4 size-[32rem]", color: "rgb(245 158 11 / 0.09)", delay: "-12s" },
];

const glyphs = [
  { text: "</>", className: "left-[6%] top-[22%]", delay: "-3s" },
  { text: "{ }", className: "right-[8%] top-[18%]", delay: "-9s" },
  { text: "=>", className: "left-[11%] bottom-[18%]", delay: "-14s" },
  { text: "git", className: "right-[10%] bottom-[24%]", delay: "-1s" },
];

export function Background() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden print:hidden">
      {orbs.map((orb) => (
        <span
          key={orb.color}
          className={`absolute animate-float rounded-full ${orb.className}`}
          style={{
            background: `radial-gradient(closest-side, ${orb.color}, transparent)`,
            animationDelay: orb.delay,
          }}
        />
      ))}
      {glyphs.map((glyph) => (
        <span
          key={glyph.text}
          className={`absolute hidden animate-float font-mono text-2xl text-white/[0.07] lg:block ${glyph.className}`}
          style={{ animationDelay: glyph.delay }}
        >
          {glyph.text}
        </span>
      ))}
    </div>
  );
}
