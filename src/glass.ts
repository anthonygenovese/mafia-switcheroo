/**
 * Mafia Switcheroo — glass.ts
 * The style layer. How the character looks while he runs.
 */

export interface Palette {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
}

export const themes: Record<string, Palette> = {
  switcheroo: {
    primary: "#1a1a2e",
    secondary: "#16213e",
    accent: "#e94560",
    background: "#0f0f1a",
  },
  daylight: {
    primary: "#f4f4f4",
    secondary: "#dfe6e9",
    accent: "#0984e3",
    background: "#ffffff",
  },
  ember: {
    primary: "#2d132c",
    secondary: "#801336",
    accent: "#ee4540",
    background: "#1a0000",
  },
}

export function applyTheme(name: string): Palette {
  const theme = themes[name];
  if (!theme) {
    throw new Error(`No glass for theme: ${name}`);
  }
  return theme;
}

export function renderStatus(name: string, x: number, y: number, palette: Palette): string {
  const bar = "█".repeat(Math.max(0, x));
  return `[${palette.accent}]${name} ${bar} (${x}, ${y})[/${palette.accent}]`;
}

// default export — the switcheroo glass
export default themes.switcheroo;
