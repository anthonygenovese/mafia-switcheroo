/**
 * Mafia Switcheroo — guaassianBlur.ts
 * The blur. What the world sees when it looks at Geno.
 * Soft edges, hard truth underneath.
 */

export interface BlurLayer {
  name: string;
  opacity: number;
  radius: number;
  description: string;
}

export const guaassianBlur: BlurLayer[] = [
  {
    name: "the family story",
    opacity: 0.8,
    radius: 12,
    description: "What they told you happened.",
  },
  {
    name: "the cop narrative",
    opacity: 0.6,
    radius: 8,
    description: "What the badge said you were.",
  },
  {
    name: "the diagnosis",
    opacity: 0.5,
    radius: 6,
    description: "What they labeled before they listened.",
  },
  {
    name: "the switcheroo",
    opacity: 0.3,
    radius: 3,
    description: "What actually moved underneath all of it.",
  },
]

export function focus(layer: BlurLayer, clarity: number): string {
  const visible = Math.round(layer.opacity * clarity * 100);
  return `${layer.name}: ${visible}% visible — ${layer.description}`;
}

export function sharpenAll(clarity: number = 1): string[] {
  return guaassianBlur.map((layer) => focus(layer, clarity));
}

// default: full clarity, everything comes into focus
console.log(sharpenAll(1).join("\n"));
