// --- Soal nomor 2 (Delivery tracker) - NPM suffix: 2915 ---

class InvalidPostalCodeError_2915 extends Error {
    constructor(code) {
        super(`Kode pos ${code} tidak valid (harus 5 digit)`);
        this.name = "InvalidPostalCodeError_2915";
        this.code = code;
    }
}

class DriverNotFoundError_2915 extends Error {
    constructor(postalCode) {
        super(`Tidak ada driver di area kode pos ${postalCode}`);
        this.name = "DriverNotFoundError_2915";
        this.postalCode = postalCode;
    }
}

class DeliveryTracker_2915 {
    static validatePostalCode_2915(code) {
        if (typeof code !== "string") {
            throw new InvalidPostalCodeError_2915(code);
        }
        if (!/^\d{5}$/.test(code)) {
            throw new InvalidPostalCodeError_2915(code);
        }
        return true;
    }

    static async assignDriver_2915(postalCode) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (postalCode === "99999") {
                    return reject(new DriverNotFoundError_2915(postalCode));
                }
                const driver = { driver: "Mas Budi", eta: "15 menit" };
                resolve(driver);
            }, 200);
        });
    }

    static async trackDelivery_2915(orderId, postalCode) {
        try {
            this.validatePostalCode_2915(postalCode);
            const driver = await this.assignDriver_2915(postalCode);
            return {
                orderId,
                driver,
                status: "Sedang diantar"
            };
        } catch (err) {
            throw err;
        } finally {
            // HAPUS LOG supaya tidak double
        }
    }
}

(async function runDeliveryTests() {
    async function runCase(label, orderId, postalCode) {
        try {
            const res = await DeliveryTracker_2915.trackDelivery_2915(orderId, postalCode);
            console.log("Close tracking session");
            console.log("Berhasil:", res);

        } catch (err) {

            if (err instanceof DriverNotFoundError_2915) {
                console.log("Tracking gagal:", err.message);
                console.log("Close tracking session");
                console.log("Driver tidak ada:", err.postalCode);
                return;
            }

            if (err instanceof InvalidPostalCodeError_2915) {
                console.log("Tracking gagal: Kode pos", err.code, "tidak valid (harus 5 digit)");
                console.log("Close tracking session");
                console.log("Kode pos salah:", err.code);
                return;
            }
        }
    }

    await runCase("Case 1", "ORD123", "12345");
    await runCase("Case 2", "ORD124", "99999");
    await runCase("Case 3", "ORD125", "12abc");
    await runCase("Case 1", "ORD123", "12345");
})();
