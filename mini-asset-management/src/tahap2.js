const barang = [
    {
        nama: "Laptop",
        harga: 5000000,
        kondisi: "Baik"
    },
    {
        nama: "Proyektor",
        harga: 3500000,
        kondisi: "Rusak"
    },
    {
        nama: "Meja",
        harga: 1000000,
        kondisi: "Baik"
    },
    {
        nama: "Kursi",
        harga: 500000,
        kondisi: "Baik"
    },
    {
        nama: "Printer",
        harga: 2000000,
        kondisi: "Rusak"
    }
];

console.log("==================================");
console.log("          STATUS BARANG");
console.log("==================================");

for (let i = 0; i < barang.length; i++) {

    if (barang[i].kondisi === "Baik") {
        console.log(`${barang[i].nama} : Layak digunakan`);
    } else {
        console.log(`${barang[i].nama} : Perlu diperbaiki`);
    }
}

console.log("\n==================================");
console.log("          KATEGORI HARGA");
console.log("==================================");

for (let i = 0; i < barang.length; i++) {

    let kategoriHarga;

    if (barang[i].harga < 1000000) {
        kategoriHarga = "Murah";
    } else if (barang[i].harga <= 3000000) {
        kategoriHarga = "Sedang";
    } else {
        kategoriHarga = "Mahal";
    }

    console.log(`${barang[i].nama} : ${kategoriHarga}`);
}

console.log("\n==================================");
console.log("          DAFTAR BARANG");
console.log("==================================");

let nomor = 0;

while (nomor < barang.length) {
    console.log(`${nomor + 1}. ${barang[nomor].nama}`);
    nomor++;
}

console.log("\n==================================");
console.log("          MENU INVENTARIS");
console.log("==================================");

console.log("1. Tampilkan Barang");
console.log("2. Tambah Barang");
console.log("3. Hapus Barang");

let pilihan = 1;

switch (pilihan) {

    case 1:
        console.log("Kamu memilih menu tampilkan barang");
        break;

    case 2:
        console.log("Kamu memilih menu tambah barang");
        break;

    case 3:
        console.log("Kamu memilih menu hapus barang");
        break;

    default:
        console.log("Menu tidak tersedia");
        break;
}

console.log("\n===== PROGRAM SELESAI =====");
