import tkinter as tk
import time, qrcode, datetime
from PIL import Image
import os

file_path = r"C:\Users\user\Desktop\users.txt"

# Fayl mavjudligini tekshirish va yaratish (test uchun)
if not os.path.exists(file_path):
    with open(file_path, 'w') as f:
        f.write("1234567890123456 1234 1000000.00\n")  # test karta

# Faylni o‘qish
def read_text_file(file_path):
    with open(file_path, 'r') as file:
        lines = file.readlines()
    users = {}
    for line in lines:
        data = line.strip().split(' ')
        if len(data) == 3:
            card_number, pin, balance = data
            users[card_number] = [float(balance), pin]
    return users

# Faylga yozish
def write_text_file(file_path, users):
    with open(file_path, 'w') as file:
        for card_number, data in users.items():
            balance, pin = data
            file.write(f"{card_number} {pin} {balance:.2f}\n")

# Login funksiyasi
def login():
    card_number = card_entry.get()
    pin = pin_entry.get()

    if card_number in users and pin == users.get(card_number)[1]:
        root.destroy()
        open_withdraw_window(card_number)
    else:
        info_label.pack()

# Pul yechish oynasi
def open_withdraw_window(card_number):
    withdraw_window = tk.Tk()
    withdraw_window.title("Pulni chiqarish")
    withdraw_window.geometry("400x250")

    def withdraw():
        try:
            amount = float(amount_entry.get())
        except ValueError:
            info_label.config(text="Iltimos, son kiriting!", fg='red')
            info_label.pack()
            return

        commission = amount * 0.01  # 1% komissiya
        current_balance = users[card_number][0]

        if amount < 50000:
            info_label.config(text="Minimal pul 50000!", fg='red')
            info_label.pack()
        elif amount + commission > current_balance:
            info_label.config(text="Pul yetarli emas!", fg='red')
            info_label.pack()
        else:
            new_balance = current_balance - (amount + commission)
            users[card_number][0] = new_balance
            write_text_file(file_path, users)
            info_label.config(text=f"Muvaffaqiyatli yechib olindi!\nKomissiya: {commission:.2f}\nBalans: {new_balance:.2f}", fg='green')
            info_label.pack()

            # QR kod yaratish
            tt = datetime.datetime.now()
            data = f"SIMCODER ATM\n\nYechildi: {amount} sum\nKomissiya: {commission:.2f} sum\nUmumiy: {amount+commission} sum\nBalans: {new_balance:.2f}\n\n{tt}"
            img = qrcode.make(data)
            filename = f"atm_qr_code_{tt.strftime('%Y%m%d_%H%M%S')}.png"
            img.save(filename)

    amount_label = tk.Label(withdraw_window, text="Qancha pul chiqarmoqchisiz:")
    amount_label.pack(pady=5)
    amount_entry = tk.Entry(withdraw_window)
    amount_entry.pack(pady=5)

    withdraw_button = tk.Button(withdraw_window, text="Pulni chiqarish", command=withdraw)
    withdraw_button.pack(pady=10)

    info_label = tk.Label(withdraw_window, text="", fg='red')
    info_label.pack()

    withdraw_window.mainloop()

# Foydalanuvchilarni o‘qish
users = read_text_file(file_path)

# Asosiy kirish oynasi
root = tk.Tk()
root.title("SIMCODER ATM")
root.geometry("400x300")

card_label = tk.Label(root, text="Karta raqami")
card_label.pack(pady=5)
card_entry = tk.Entry(root)
card_entry.pack(pady=5)

pin_label = tk.Label(root, text="PIN")
pin_label.pack(pady=5)
pin_entry = tk.Entry(root, show="*")
pin_entry.pack(pady=5)

login_button = tk.Button(root, text="Kirish", command=login)
login_button.pack(pady=10)

info_label = tk.Label(root, text='Karta raqami yoki PIN notugri!', fg='red')

root.mainloop()