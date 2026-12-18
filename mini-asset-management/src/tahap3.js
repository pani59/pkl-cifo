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

console.log("===== DAFTAR BARANG =====");

for (let i = 0; i < daftarBarang.length; i++) {
    console.log(`${i + 1}. ${daftarBarang[i]}`);
}

daftarBarang.push("Scanner");

console.log("\nSetelah menambahkan barang:");
console.log(daftarBarang);

daftarBarang.splice(0, 1);

console.log("\nSetelah menghapus barang:");
console.log(daftarBarang);

let cariBarang = "Printer";

let hasilCari = daftarBarang.indexOf(cariBarang);

if (hasilCari !== -1) {
    console.log(`\nBarang ${cariBarang} ditemukan pada index ${hasilCari}`);
} else {
    console.log("\nBarang tidak ditemukan");
}

console.log("\nJumlah barang: " + daftarBarang.length);

daftarBarang.pop();

console.log("\nSetelah menggunakan pop():");
console.log(daftarBarang);