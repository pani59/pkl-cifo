const fs = require("fs/promises");
const path = require("path");

const filePath = path.join(__dirname, "../data/assets.json");


function prosesSatu() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Proses satu selesai");
        }, 1000);
    });
}


function prosesDua() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Proses dua selesai");
        }, 2000);
    });
}


function prosesTiga() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            reject(new Error("Proses tiga gagal"));
        }, 1000);
    });
}


function ambilDataInventaris() {
    return new Promise((resolve, reject) => {
        setTimeout(async () => {
            try {
                const isiFile = await fs.readFile(filePath, "utf8");
                const data = JSON.parse(isiFile);

                resolve(data);
            } catch (error) {
                reject(error);
            }
        }, 2000);
    });
}


async function jalankanLatihan() {

   
    console.log("\n=== TANPA MENUNGGU ===");

    prosesSatu().then(console.log);
    prosesDua().then(console.log);

    console.log("Program tetap berjalan tanpa menunggu.");

    await new Promise(resolve => setTimeout(resolve, 2200));


   
    console.log("\n=== MENGGUNAKAN THEN DAN CATCH ===");

    await prosesSatu()
        .then(hasil => {
            console.log(hasil);
            return prosesTiga();
        })
        .then(hasil => {
            console.log(hasil);
        })
        .catch(error => {
            console.log("Error ditangani:", error.message);
        });


    
    console.log("\n=== MENGGUNAKAN ASYNC/AWAIT ===");

    try {
        const hasil1 = await prosesSatu();
        console.log(hasil1);

        const hasil2 = await prosesDua();
        console.log(hasil2);

        const hasil3 = await prosesTiga();
        console.log(hasil3);

    } catch (error) {
        console.log("Error ditangani try/catch:", error.message);
    }


    
    console.log("\n=== MENGAMBIL DATA INVENTARIS ===");

    try {
        console.log("Sedang mengambil data...");

        const data = await ambilDataInventaris();

        console.log("Data berhasil diambil:");
        console.log(data);

    } catch (error) {
        console.log("Gagal mengambil data:", error.message);
    }
}

jalankanLatihan();
