export const C = {
  base: "var(--c-base)",
  lavender: "var(--c-lavender)",
  purple: "var(--c-purple)",
  red: "var(--c-red-2)",
  ink: "var(--c-ink)",
  light: "var(--c-light)", 
  dark: "var(--c-dark)", 
  darker: "var(--c-darker)",
  onPrimary: "var(--c-on-primary)",
};

export const raised = (d = 8, b = 20) =>
  `${d}px ${d}px ${b}px ${C.dark}, -${d}px -${d}px ${b}px ${C.light}, inset 0px 0px 0px ${C.dark}, inset 0px 0px 0px ${C.light}`;

export const pressed = (d = 4, b = 8) =>
  `0px 0px 0px ${C.dark}, 0px 0px 0px ${C.light}, inset ${d}px ${d}px ${b}px ${C.dark}, inset -${d}px -${d}px ${b}px ${C.light}`;

export const clayBg = "linear-gradient(145deg, var(--c-clay-1), var(--c-clay-2))";
export const wellBg = "linear-gradient(145deg, var(--c-well-1), var(--c-well-2))";
export const primaryBg = "linear-gradient(145deg, var(--c-primary-1), var(--c-primary-2))";

export const spring = { type: "spring", stiffness: 420, damping: 28 };
export const fontFamily =
  "var(--font-jakarta), 'Plus Jakarta Sans', 'Outfit', sans-serif";