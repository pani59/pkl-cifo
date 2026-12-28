const fs = require("fs/promises");
const path = require("path");

const filePath = path.join(__dirname, "../data/assets.json");

async function kelolaDataInventaris() {
    try {
       
        const data = await fs.readFile(filePath, "utf8");

        
        const inventaris = JSON.parse(data);

        console.log("=== DATA INVENTARIS ===");

        
        console.log(inventaris);

        
        console.log("\n=== NAMA BARANG ===");

        inventaris.forEach((barang) => {
            console.log(barang.name);
        });

       
        const barangBaru = {
            id: 4,
            name: "Printer",
            category: "Elektronik",
            price: 2000000,
            stock: 3,
            condition: "Baik"
        };

        
        const sudahAda = inventaris.some(
            (barang) => barang.id === barangBaru.id
        );

        if (!sudahAda) {
            inventaris.push(barangBaru);
            console.log("\nBarang baru berhasil ditambahkan.");
        } else {
            console.log("\nBarang dengan ID tersebut sudah ada.");
        }

        
        await fs.writeFile(
            filePath,
            JSON.stringify(inventaris, null, 4)
        );

        console.log("Data berhasil disimpan.");

        
        const dataTerbaru = await fs.readFile(filePath, "utf8");
        const hasil = JSON.parse(dataTerbaru);

        console.log("\n=== DATA SETELAH DISIMPAN ===");
        console.log(hasil);

    } catch (error) {
        console.log("Terjadi kesalahan:", error.message);
    }
}

kelolaDataInventaris();