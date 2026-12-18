/**
 * Mafia Switcheroo — the character, typed.
 * TypeScript mirror of run.py. Same soul, stricter grammar.
 */

interface Position {
  x: number;
  y: number;
}

class Character {
  name: string;
  position: Position;
  alive: boolean;

  constructor(name: string = "Geno") {
    this.name = name;
    this.position = { x: 0, y: 0 };
    this.alive = true;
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
    return `${this.name} @ (${this.position.x}, ${this.position.y})`;
  }
}

const geno = new Character();
console.log(geno.status());
for (let i = 0; i < 5; i++) {
  geno.run(1);
  console.log(geno.status());
}
console.log(`${geno.name} is moving. Nobody stopped him.');
