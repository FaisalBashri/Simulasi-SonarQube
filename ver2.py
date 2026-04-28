# Fungsi dipisah menjadi lebih kecil dan modular

def hitung_diskon_vip(payment_method, is_holiday):
    # Menggunakan Early Return untuk menghindari Nesting (If bersarang)
    if payment_method == "Kredit_Bank_X" and is_holiday:
        return 30
    if payment_method == "Kredit_Bank_X" and not is_holiday:
        return 20
    if is_holiday:
        return 15
    
    return 10

def get_diskon(user, payment_method, is_holiday):
    # Guard Clause: Cegat di awal jika bukan member
    if not user.is_member:
        return 0 

    # Delegasi tugas ke fungsi lain jika VIP
    if user.type == "VIP":
        return hitung_diskon_vip(payment_method, is_holiday)

    # Default untuk member biasa
    return 5