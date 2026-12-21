const barang1 = {
    nama: "Laptop",
    kode: "BR001",
    kategori: "Elektronik",
    harga: 7500000,
    kondisi: "Baik"
};

const barang2 = {
    nama: "Proyektor",
    kode: "BR002",
    kategori: "Elektronik",
    harga: 4500000,
    kondisi: "Baik"
};

const barang3 = {
    nama: "Meja",
    kode: "BR003",
    kategori: "Furniture",
    harga: 1500000,
    kondisi: "Rusak"
};

let namaSekolah = "SMK Negeri Compreng"; // String
let jumlahBarang = 3;                   // Number
let inventarisAktif = true;             // Boolean

console.log("==================================");
console.log("       DATA INVENTARIS SEKOLAH");
console.log("==================================");

console.log("\n===== BARANG 1 =====");
console.log(`Nama     : ${barang1.nama}`);
console.log(`Kode     : ${barang1.kode}`);
console.log(`Kategori : ${barang1.kategori}`);
console.log(`Harga    : Rp${barang1.harga}`);
console.log(`Kondisi  : ${barang1.kondisi}`);

console.log("\n===== BARANG 2 =====");
console.log(`Nama     : ${barang2.nama}`);
console.log(`Kode     : ${barang2.kode}`);
console.log(`Kategori : ${barang2.kategori}`);
console.log(`Harga    : Rp${barang2.harga}`);
console.log(`Kondisi  : ${barang2.kondisi}`);

console.log("\n===== BARANG 3 =====");
console.log(`Nama     : ${barang3.nama}`);
console.log(`Kode     : ${barang3.kode}`);
console.log(`Kategori : ${barang3.kategori}`);
console.log(`Harga    : Rp${barang3.harga}`);
console.log(`Kondisi  : ${barang3.kondisi}`);

const totalHarga = barang1.harga + barang2.harga + barang3.harga;

console.log("\n==================================");
console.log("          TOTAL INVENTARIS");
console.log("==================================");

console.log(`Nama Sekolah  : ${namaSekolah}`);
console.log(`Jumlah Barang : ${jumlahBarang}`);
console.log(`Status Aktif  : ${inventarisAktif}`);
console.log(`Total Harga   : Rp${totalHarga}`);

console.log("==================================");
console.log("       PROGRAM SELESAI");
console.log("==================================");
