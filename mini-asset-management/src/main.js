const assets = require("./assets");

console.log("================================");
console.log("     MINI ASSET MANAGEMENT");
console.log("================================");

console.log("\n===== DATA INVENTARIS =====");

assets.tampilkanBarang();

console.log("\n===== TAMBAH BARANG =====");

assets.tambahBarang(
    "Tablet",
    "Elektronik",
    3000000,
    4,
    "Baik"
);

console.log("\n===== CARI BARANG =====");

const hasilCari = assets.cariBarang(1);

console.log(hasilCari);

console.log("\n===== UBAH BARANG =====");

assets.ubahBarang(1, {
    name: "Laptop ASUS",
    category: "Elektronik",
    price: 6000000,
    stock: 7,
    condition: "Baik"
});

console.log("\n===== HAPUS BARANG =====");

assets.hapusBarang(10);

console.log("\n===== FILTER KATEGORI =====");

console.log(assets.filterKategori("Elektronik"));

console.log("\n===== FILTER KONDISI =====");

console.log(assets.filterKondisi("Rusak"));

console.log("\n===== TOTAL STOK =====");

console.log("Total stok:", assets.totalStok());

console.log("\n===== TOTAL NILAI =====");

console.log("Total nilai: Rp" + assets.totalNilai());

console.log("\n===== STATISTIK KONDISI =====");

console.log(assets.statistikKondisi());

console.log("\n===== DATA AKHIR INVENTARIS =====");

assets.tampilkanBarang();

console.log("\n================================");
console.log("    PROGRAM SELESAI DIJALANKAN");
console.log("================================");
