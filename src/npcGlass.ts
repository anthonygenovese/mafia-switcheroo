/**
 * Mafia Switcheroo — npcGlass.ts
 * The NPCs. Everyone else in the story.
 * They watch. They don't run.
 */

interface Palette {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
}

export interface NPC {
  name: string;
  role: string;
  palette: Palette;
  dialogue: string;
}

const npcThemes: Record<string, Palette> = {
  cop: {
    primary: "#2c3e50",
    secondary: "#34495e",
    accent: "#3498db",
    background: "#1b2631",
  },
  family: {
    primary: "#6c3483",
    secondary: "#8e44ad",
    accent: "#d2b4de",
    background: "#2c2c54",
  },
  shadow: {
    primary: "#000000",
    secondary: "#1a1a1a",
    accent: "#4a4a4a",
    background: "#0d0d0d",
  },
}

export function createNPC(name: string, role: string, theme: string, dialogue: string): NPC {
  const palette = npcThemes[theme] ?? npcThemes.shadow;
  return { name, role, palette, dialogue };
}

export function speak(npc: NPC): string {
  return `${npc.name} (${npc.role}): "${npc.dialogue}"`;
}

const examples: NPC[] = [
  createNPC("Roley", "coworker", "family", "You got this, Geno."),
  createNPC("The Detective", "shadow", "cop", "We know what happened in that house."),
  createNPC("Mom", "family", "family", "You can't remember that."),
]

examples.forEach((npc) => console.log(speak(npc)));
