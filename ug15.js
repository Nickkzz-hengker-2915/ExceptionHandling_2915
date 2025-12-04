// --- Soal nomor 1 (Order service) - NPM suffix: 2915 ---

class MenuNotAvailableError_2915 extends Error {
    constructor(menuId, menuName) {
        super(`${menuName} (ID: ${menuId})`);
        this.name = "MenuNotAvailableError_2915";
        this.menuId = menuId;
        this.menuName = menuName;
    }
}

class InsufficientBalanceError_2915 extends Error {
    constructor(shortage) {
        super(`Saldo kurang Rp${shortage.toLocaleString('id-ID')}`);
        this.name = "InsufficientBalanceError_2915";
        this.shortage = shortage;
    }
}

class OrderService_2915 {
    static menus = {
        101: { name: "Sate Ayam", price: 30000 },
        202: { name: "Mie Ayam", price: 15000 },
        303: { name: "Nasi Goreng", price: 25000 },
        999: { name: "Nasi Goreng Spesial", price: 35000 } // simulate sold out
    };

    static validatePhone_2915(phone) {
        if (typeof phone !== "string" || !/^08\d{6,11}$/.test(phone.trim())) {
            throw new Error(`Nomor ${phone} tidak valid`);
        }
        return true;
    }

    static checkMenuAvailability_2915(menuId) {
        const m = this.menus[menuId];
        if (!m) throw new MenuNotAvailableError_2915(menuId, `Menu dengan ID ${menuId}`);
        if (menuId === 999) throw new MenuNotAvailableError_2915(menuId, m.name);
        return m;
    }

    static async processOrder_2915(menuId, qty = 1, walletBalance = 0, phone) {
        try {
            this.validatePhone_2915(phone);
            const menu = this.checkMenuAvailability_2915(menuId);
            const total = menu.price * qty;
            if (walletBalance < total) throw new InsufficientBalanceError_2915(total - walletBalance);
            return { menuId, qty, total, status: "Pesanan berhasil!" };
        } catch (err) {
            throw err;
        } finally {
            console.log("Clear cart session");
        }
    }
}


(async () => {
    async function runCase(name, menuId, qty, wallet, phone) {
        try {
            const res = await OrderService_2915.processOrder_2915(menuId, qty, wallet, phone);
            console.log(name + ":", res);
        } catch (err) {
            if (err instanceof MenuNotAvailableError_2915) {
                console.log("Menu/Validasi gagal:", err.message);
            } else if (err instanceof InsufficientBalanceError_2915) {
                console.log("Saldo kurang:", err.message);
            } else {
                console.log("Menu/Validasi gagal:", err.message);
            }
        }
    }

    await runCase("Case 1", 303, 1, 100000, "08123");              
    await runCase("Case 2", 999, 1, 100000, "081234567890");      
    await runCase("Case 3", 101, 1, 15000, "081234567890");        
    await runCase("Case 4", 303, 2, 60000, "081234567890");       
})();
