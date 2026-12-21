
const inventaris = require("./data");

function tampilkanBarang() {
    console.log("\n===== DATA INVENTARIS =====");

    inventaris.forEach((barang) => {
        console.log(`
ID        : ${barang.id}
Nama      : ${barang.name}
Kategori  : ${barang.category}
Harga     : Rp${barang.price}
Stok      : ${barang.stock}
Kondisi   : ${barang.condition}
----------------------------
`);
    });
}

function tambahBarang(barangBaru) {
    inventaris.push(barangBaru);
    console.log("Barang berhasil ditambahkan!");
}

function cariBarang(id) {
    const barang = inventaris.find(
        (item) => item.id === id
    );

    if (barang) {
        console.log("Barang ditemukan:", barang);
        return barang;
    }

    console.log("Barang tidak ditemukan!");
    return null;
}

function ubahBarang(id, dataBaru) {
    const index = inventaris.findIndex(
        (item) => item.id === id
    );

    if (index !== -1) {
        inventaris[index] = {
            ...inventaris[index],
            ...dataBaru
        };

        console.log("Barang berhasil diubah!");
        return true;
    }

    console.log("Barang tidak ditemukan!");
    return false;
}

function hapusBarang(id) {
    const index = inventaris.findIndex(
        (item) => item.id === id
    );

    if (index !== -1) {
        inventaris.splice(index, 1);
        console.log("Barang berhasil dihapus!");
        return true;
    }

    console.log("Barang tidak ditemukan!");
    return false;
}

function filterKategori(kategori) {
    return inventaris.filter(
        (barang) =>
            barang.category.toLowerCase() ===
            kategori.toLowerCase()
    );
}

function totalStok() {
    return inventaris.reduce(
        (total, barang) => total + barang.stock,
        0
    );
}

function totalNilaiInventaris() {
    return inventaris.reduce(
        (total, barang) =>
            total + barang.price * barang.stock,
        0
    );
}

function statistikKondisi() {
    const statistik = {};

    inventaris.forEach((barang) => {
        statistik[barang.condition] =
            (statistik[barang.condition] || 0) +
            barang.stock;
    });

    return statistik;
}

function ringkasanInventaris() {
    console.log("\n===== RINGKASAN INVENTARIS =====");
    console.log("Jumlah jenis barang :", inventaris.length);
    console.log("Total stok barang   :", totalStok());
    console.log(
        "Total nilai barang  : Rp" +
        totalNilaiInventaris()
    );
    console.log("Statistik kondisi   :", statistikKondisi());
}

module.exports = {
    tampilkanBarang,
    tambahBarang,
    cariBarang,
    ubahBarang,
    hapusBarang,
    filterKategori,
    totalStok,
    totalNilaiInventaris,
    statistikKondisi,
    ringkasanInventaris
};
