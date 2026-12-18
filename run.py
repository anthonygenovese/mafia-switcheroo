#!/usr/bin/env python3
"""Mafia Switcheroo — the runner.
Makes the character move. Version 1.
"""

import time
import sys


class Character:
    def __init__(self, name="Geno"):
        self.name = name
        self.position = 0
        self.alive = True

    def run(self, steps=1):
        """Move forward. Each step is one unit of ground gained."""
        if not self.alive:
            print(f"{self.name} can't run. Not yet.")
            return False
        self.position += steps
        return True

    def status(self):
        return f"{self.name} @ position {self.position}"


def main():
    c = Character()
    print(c.status())
    for _ in range(5):
        c.run(1)
        print(c.status())
        time.sleep(0.3)
    print(f"{c.name} is moving. Nobody stopped him.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
