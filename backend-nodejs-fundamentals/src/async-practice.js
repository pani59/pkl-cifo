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
            resolve("Proses tiga selesai");
        }, 1500);
    });
}


console.log("=== MENGGUNAKAN THEN ===");

prosesSatu()
    .then((hasil) => {
        console.log(hasil);
        return prosesDua();
    })
    .then((hasil) => {
        console.log(hasil);
        return prosesTiga();
    })
    .then((hasil) => {
        console.log(hasil);
    })
    .catch((error) => {
        console.log("Terjadi kesalahan:", error);
    });


async function jalankanProses() {
    console.log("\n=== MENGGUNAKAN ASYNC AWAIT ===");

    try {
        const hasil1 = await prosesSatu();
        console.log(hasil1);

        const hasil2 = await prosesDua();
        console.log(hasil2);

        const hasil3 = await prosesTiga();
        console.log(hasil3);

    } catch (error) {
        console.log("Terjadi kesalahan:", error);
    }
}

jalankanProses();


function ambilDataInventaris() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve([
                "Laptop",
                "Proyektor",
                "Meja"
            ]);
        }, 2000);
    });
}

async function tampilkanInventaris() {
    console.log("\nMengambil data inventaris...");

    try {
        const data = await ambilDataInventaris();
        console.log("Data inventaris:", data);

    } catch (error) {
        console.log("Gagal mengambil data:", error);
    }
}

tampilkanInventaris();