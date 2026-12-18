#!/usr/bin/env python3
"""Mafia Switcheroo — rain.py
The weather. What falls on everyone, no matter the glass.
"""

import random
import time


class Rain:
    def __init__(self, intensity=5):
        self.intensity = intensity
        self.drops = 0

    def fall(self, count=None):
        """Let it rain. Each drop is one unit of weather."""
        n = count if count is not None else self.intensity
        for _ in range(n):
            self.drops += 1
            print("." * random.randint(1, 3), end=" ")
        print()
        return n

    def status(self):
        return f"Rain: {self.drops} drops fallen, intensity {self.intensity}"


def main():
    storm = Rain(intensity=7)
    print(storm.status())
    for _ in range(4):
        storm.fall()
        time.sleep(0.2)
    print(storm.status())
    print("The glass doesn't stop it. It just runs down.")
    return 0


if __name__ == "__main__":
    main()
