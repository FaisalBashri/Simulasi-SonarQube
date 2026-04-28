# Fungsi Diskon Otomatis buatan Igi
def get_diskon(user, payment_method, is_holiday):
    diskon = 0
    
    if user.is_member:
        if user.type == "VIP":
            if payment_method == "Kredit_Bank_X":
                if is_holiday:
                    diskon = 30  # Diskon 30%
                else:
                    diskon = 20  # Diskon 20%
            else:
                if is_holiday:
                    diskon = 15  # Diskon 15%
                else:
                    diskon = 10  # Diskon 10%
        else:
            diskon = 5  # Member biasa diskon 5%
    else:
        diskon = 0  # Bukan member tidak dapat diskon
        
    return diskon