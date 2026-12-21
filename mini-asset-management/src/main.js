const assets = require("./assets");

console.log("================================");
console.log("     MINI ASSET MANAGEMENT");
console.log("================================");

assets.tampilkanBarang();

console.log("\n===== TAMBAH BARANG =====");

assets.tambahBarang({
    id: 11,
    name: "Tablet",
    category: "Elektronik",
    price: 3000000,
    stock: 4,
    condition: "Baik"
});

console.log("\n===== CARI BARANG ID 1 =====");

console.log(assets.cariBarang(1));

console.log("\n===== UBAH BARANG ID 1 =====");

assets.ubahBarang(1, {
    name: "Laptop ASUS",
    stock: 7,
    condition: "Baik"
});

console.log("\n===== HAPUS BARANG ID 10 =====");

assets.hapusBarang(10);

console.log("\n===== FILTER ELEKTRONIK =====");

console.log(assets.filterKategori("Elektronik"));

console.log("\n===== FILTER BARANG RUSAK =====");

console.log(assets.filterKondisi("Rusak"));

console.log("\n===== TOTAL STOK =====");

console.log("Total stok:", assets.totalStok());

console.log("\n===== TOTAL NILAI INVENTARIS =====");

console.log(
    "Total nilai: Rp" +
    assets.totalNilaiInventaris().toLocaleString("id-ID")
);

console.log("\n===== STATISTIK KONDISI =====");

console.log(assets.statistikKondisi());

assets.ringkasanInventaris();

console.log("\n===== DATA AKHIR INVENTARIS =====");

assets.tampilkanBarang();

console.log("\n================================");
console.log("    PROGRAM SELESAI DIJALANKAN");
console.log("================================");
