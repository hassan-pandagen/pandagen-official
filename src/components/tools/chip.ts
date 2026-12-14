// The tap-to-pick button used by the tools: pressed scale .97 over 150ms, dark when chosen.
export const chip = (on: boolean) =>
  `rounded-full border px-4 py-2 text-sm font-semibold transition-[transform,background-color,color] duration-150 ease-out active:scale-[.97] focus:outline-none focus-visible:ring-2 focus-visible:ring-cognac ${on ? "border-charcoal bg-charcoal text-white" : "border-stone-400 bg-white text-charcoal hover:bg-stone-100"}`;
