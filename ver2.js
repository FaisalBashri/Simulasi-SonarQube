// Fungsi dipisah menjadi lebih kecil dan modular

function hitungDiskonVIP(paymentMethod, isHoliday) {
    // Menggunakan Early Return untuk menghindari Nesting
    if (paymentMethod === "Kredit_Bank_X" && isHoliday) return 30;
    if (paymentMethod === "Kredit_Bank_X" && !isHoliday) return 20;
    if (isHoliday) return 15;

    return 10;
}

function getDiskon(user, paymentMethod, isHoliday) {
    // Guard Clause: Cegat di awal jika bukan member
    if (!user.isMember) {
        return 0;
    }

    // Delegasi tugas ke fungsi lain jika VIP
    if (user.type === "VIP") {
        return hitungDiskonVIP(paymentMethod, isHoliday);
    }

    // Default untuk member biasa
    return 5;
}