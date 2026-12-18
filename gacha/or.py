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
    activate_win = tk.Toplevel(root)
    activate_win.title("The Clock")
    activate_win.geometry("300x150")
    tk.Label(activate_win, text="a 75 dollar gift card from Sububaru", font=("Arial", 12)).pack(pady=20)
    tk.Button(activate_win, text="Activate", command=lambda: None).pack(pady=10)
    activate_win.mainloop()
else:
    print("Clock declined. Time stands still.")
    root.destroy()
