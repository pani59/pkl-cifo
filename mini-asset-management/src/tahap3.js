let daftarBarang = [
    "Laptop",
    "Komputer",
    "Printer",
    "Proyektor",
    "Meja",
    "Kursi",
    "Papan Tulis",
    "Speaker",
    "Keyboard",
    "Mouse"
];

console.log("==================================");
console.log("          DAFTAR BARANG");
console.log("==================================");

for (let i = 0; i < daftarBarang.length; i++) {
    console.log(`${i + 1}. ${daftarBarang[i]}`);
}

daftarBarang.push("Scanner");

console.log("\n===== SETELAH MENAMBAHKAN BARANG =====");
console.log(daftarBarang);

daftarBarang.splice(0, 1);

console.log("\n===== SETELAH MENGHAPUS BARANG =====");
console.log(daftarBarang);

let cariBarang = "Printer";

let hasilCari = daftarBarang.indexOf(cariBarang);

console.log("\n===== PENCARIAN BARANG =====");

if (hasilCari !== -1) {
    console.log(`Barang ${cariBarang} ditemukan pada index ${hasilCari}`);
} else {
    console.log(`Barang ${cariBarang} tidak ditemukan`);
}

console.log("\n===== JUMLAH BARANG =====");
console.log(`Jumlah barang: ${daftarBarang.length}`);

daftarBarang.pop();

console.log("\n===== SETELAH MENGGUNAKAN POP() =====");
console.log(daftarBarang);

console.log("\n===== PROGRAM SELESAI =====");
