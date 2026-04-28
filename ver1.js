// Fungsi Diskon Otomatis buatan Igi
function getDiskon(user, paymentMethod, isHoliday) {
    let diskon = 0;

    if (user.isMember) {
        if (user.type === "VIP") {
            if (paymentMethod === "Kredit_Bank_X") {
                if (isHoliday) {
                    diskon = 30; // Diskon 30%
                } else {
                    diskon = 20; // Diskon 20%
                }
            } else {
                if (isHoliday) {
                    diskon = 15; // Diskon 15%
                } else {
                    diskon = 10; // Diskon 10%
                }
            }
        } else {
            diskon = 5; // Member biasa diskon 5%
        }
    } else {
        diskon = 0; // Bukan member tidak dapat diskon
    }

    return diskon;
}