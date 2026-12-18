import random
import tkinter as tk
from tkinter import messagebox

WARNINGS = [
    "This is not a drill. The pigeons are watching.",
    "You have been assigned a random number. It is 7. Do not question it.",
    "Warning: your coffee is getting cold. This cannot be undone.",
]

root = tk.Tk()
root.withdraw()

messagebox.showinfo("Official Warning", random.choice(WARNINGS))
print("WARNING: Acknowledged. Proceed with caution.")

run_clock = messagebox.askyesno("Final Question", "Do you wanna run the clock?")
if run_clock:
    print("Clock started. Tick tock.")
else:
    print("Clock declined. Time stands still.")
