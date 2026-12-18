/**
 * Mafia Switcheroo — CharacterGlass.ts
 * The character and the glass, one file.
 * Typed, styled, and running.
 */

interface Position {
  x: number;
  y: number;
}

interface Palette {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
}

const themes: Record<string, Palette> = {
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

class Character {
  name: string;
  position: Position;
  alive: boolean;
  palette: Palette;

  constructor(name: string = "Geno", theme: string = "switcheroo") {
    this.name = name;
    this.position = { x: 0, y: 0 };
    this.alive = true;
    this.palette = themes[theme] ?? themes.switcheroo;
  }

  run(steps: number = 1): boolean {
    if (!this.alive) {
      console.log(`${this.name} can't run. Not yet.');
      return false;
    }
    this.position.x += steps;
    return true;
  }

  status(): string {
    const bar = "█".repeat(Math.max(0, this.position.x));
    return `[${this.palette.accent}]${this.name} ${bar} (${this.position.x}, ${this.position.y})[/${this.palette.accent}]`;
  }

  setTheme(theme: string): void {
    const next = themes[theme];
    if (!next) {
      throw new Error(`No glass for theme: ${theme}`);
    }
    this.palette = next;
  }
}

const geno = new Character();
console.log(geno.status());
for (let i = 0; i < 5; i++) {
  geno.run(1);
  console.log(geno.status());
}
geno.setTheme("ember");
console.log(geno.status());
console.log(`${geno.name} is moving. Nobody stopped him.');
