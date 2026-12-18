const  barang1 = {
    nama: "Leptop",
    kode: "BR001",
    kategori: "Elektronik",
    harga: 7500000,
    kondisi: "Baik",
};

const  barang2 = {
    nama: "Proyektor",
    kode: "BR002",
    kategori: "Elektronik",
    harga: 4500000,
    kondisi: "Baik",
};

const  barang3 = {
    nama: "Meja",
    kode: "BR003",
    kategori: "Furniture",
    harga: 1500000,
    kondisi: "Rusak",
};

console.log("===== DATA INVENTARIS BARANG =====");

console.log(`
    Nama      : ${barang1.nama}
    Kode      : ${barang1.kode}
    Kategori  : ${barang1.kategori}
    Harga     : Rp${barang1.harga}
    Kondisi   : ${barang1.kondisi}
`);

console.log(`
    Nama      : ${barang2.nama}
    Kode      : ${barang2.kode}
    Kategori  : ${barang2.kategori}
    Harga     : Rp${barang2.harga}
    Kondisi   : ${barang2.kondisi}
`);

console.log(`
    Nama      : ${barang3.nama}
    Kode      : ${barang3.kode}
    Kategori  : ${barang3.kategori}
    Harga     : Rp${barang3.harga}
    Kondisi   : ${barang3.kondisi}
`);

const totalHarga = barang1.harga + barang2.harga + barang3.harga;

console.log("===== TOTAK HARGA BARANG =====");
console.log(`Total Harga: Rp${totalHarga}`);