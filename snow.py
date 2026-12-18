#!/usr/bin/env python3
"""Mafia Switcheroo — snow.py
The snow. It falls on everything. Covers the tracks.
"""

import random
import time


class Snowflake:
    def __init__(self):
        self.x = random.uniform(0, 80)
        self.y = 0
        self.speed = random.uniform(0.5, 2.0)
        self.size = random.choice([".", "*", "+"])

    def fall(self):
        self.y += self.speed
        self.x += random.uniform(-0.3, 0.3)


def snowfall(seconds=3):
    flakes = [Snowflake() for _ in range(40)]
    end = time.time() + seconds
    while time.time() < end:
        for f in flakes:
            f.fall()
            if f.y > 24:
                f.y = 0
                f.x = random.uniform(0, 80)
        frame = [[" " for _ in range(80)] for _ in range(24)]
        for f in flakes:
            xi, yi = int(f.x), int(f.y)
            if 0 <= xi < 80 and 0 <= yi < 24:
                frame[yi][xi] = f.size
        print("\n".join("".join(row) for row in frame))
        time.sleep(0.1)


if __name__ == "__main__":
    snowfall()
    print("Everything's covered now.")
