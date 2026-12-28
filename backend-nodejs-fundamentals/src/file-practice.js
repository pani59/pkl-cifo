const fs = require("fs/promises");
const path = require("path");

const filePath = path.join(__dirname, "../data/assets.json");

async function kelolaDataInventaris() {

    try {

        
        const isiFile = await fs.readFile(filePath, "utf8");


        const inventaris = JSON.parse(isiFile);

        if (!Array.isArray(inventaris)) {
            throw new Error("Data inventaris harus berupa Array");
        }

       
        console.log("\n=== SELURUH DATA INVENTARIS ===");

        console.log(inventaris);

       
        console.log("\n=== NAMA SETIAP BARANG ===");

        inventaris.forEach((barang) => {
            console.log(barang.name);
        });

       
        console.log("\n=== MENAMBAHKAN BARANG ===");

        const sudahAda = inventaris.some(
            (barang) => barang.name === "Printer"
        );

        if (!sudahAda) {

            const idBaru = inventaris.length > 0
                ? Math.max(...inventaris.map(barang => barang.id)) + 1
                : 1;

            const barangBaru = {
                id: idBaru,
                name: "Printer",
                category: "Elektronik",
                price: 2000000,
                stock: 3,
                condition: "Baik"
            };

            inventaris.push(barangBaru);

            console.log("Barang Printer berhasil ditambahkan.");

        } else {
            console.log("Barang Printer sudah tersedia.");
        }

        
        await fs.writeFile(
            filePath,
            JSON.stringify(inventaris, null, 4),
            "utf8"
        );

        console.log("Data berhasil disimpan.");

       
        const dataTerbaru = await fs.readFile(filePath, "utf8");

        const hasil = JSON.parse(dataTerbaru);

        
        console.log("\n=== DATA SETELAH DISIMPAN ===");

        console.log(hasil);

    } catch (error) {

        console.log(
            "Terjadi kesalahan:",
            error.message
        );

    }

}

kelolaDataInventaris();
