const inventaris = require("./data");

function tampilkanBarang() {
    console.log("\n===== DATA INVENTARIS =====");

    if (inventaris.length === 0) {
        console.log("Belum ada data barang.");
        return;
    }

    inventaris.forEach((barang, index) => {
        console.log(`
${index + 1}. ID        : ${barang.id}
   Nama      : ${barang.name}
   Kategori  : ${barang.category}
   Harga     : Rp${barang.price.toLocaleString("id-ID")}
   Stok      : ${barang.stock}
   Kondisi   : ${barang.condition}
--------------------------------`);
    });
}

function tambahBarang(barangBaru) {
    if (!barangBaru || typeof barangBaru !== "object") {
        console.log("Input barang tidak valid.");
        return false;
    }

    const { id, name, category, price, stock, condition } = barangBaru;

    if (
        !Number.isInteger(id) || id <= 0 ||
        !name || !category ||
        !Number.isFinite(price) || price < 0 ||
        !Number.isInteger(stock) || stock < 0 ||
        !condition
    ) {
        console.log("Data barang tidak valid.");
        return false;
    }

    if (inventaris.some(barang => barang.id === id)) {
        console.log("ID sudah digunakan.");
        return false;
    }

    inventaris.push(barangBaru);

    console.log("Barang berhasil ditambahkan!");
    return true;
}

function cariBarang(id) {
    const barang = inventaris.find(item => item.id === id);

    if (!barang) {
        console.log("Barang tidak ditemukan.");
        return null;
    }

    return barang;
}

function ubahBarang(id, dataBaru) {
    const barang = cariBarang(id);

    if (!barang) {
        return false;
    }

    if (!dataBaru || typeof dataBaru !== "object") {
        console.log("Data perubahan tidak valid.");
        return false;
    }

    if (
        dataBaru.id !== undefined &&
        dataBaru.id !== id &&
        inventaris.some(item => item.id === dataBaru.id)
    ) {
        console.log("ID baru sudah digunakan.");
        return false;
    }

    const hasil = { ...barang, ...dataBaru };

    if (
        !hasil.name ||
        !hasil.category ||
        !Number.isFinite(hasil.price) ||
        hasil.price < 0 ||
        !Number.isInteger(hasil.stock) ||
        hasil.stock < 0 ||
        !hasil.condition
    ) {
        console.log("Data perubahan tidak valid.");
        return false;
    }

    Object.assign(barang, dataBaru);

    console.log("Barang berhasil diubah!");
    return true;
}

function hapusBarang(id) {
    const index = inventaris.findIndex(
        barang => barang.id === id
    );

    if (index === -1) {
        console.log("Barang tidak ditemukan.");
        return false;
    }

    inventaris.splice(index, 1);

    console.log("Barang berhasil dihapus!");
    return true;
}

function filterKategori(kategori) {
    return inventaris.filter(
        barang =>
            barang.category.toLowerCase() ===
            String(kategori).toLowerCase()
    );
}

function filterKondisi(kondisi) {
    return inventaris.filter(
        barang =>
            barang.condition.toLowerCase() ===
            String(kondisi).toLowerCase()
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
    return inventaris.reduce((statistik, barang) => {
        statistik[barang.condition] =
            (statistik[barang.condition] || 0) + 1;

        return statistik;
    }, {});
}

function ringkasanInventaris() {
    console.log("\n===== RINGKASAN INVENTARIS =====");

    console.log("Jumlah jenis barang :", inventaris.length);
    console.log("Total seluruh stok  :", totalStok());

    console.log(
        "Total nilai aset    : Rp" +
        totalNilaiInventaris().toLocaleString("id-ID")
    );

    console.log("Jumlah per kondisi  :", statistikKondisi());
}

module.exports = {
    tampilkanBarang,
    tambahBarang,
    cariBarang,
    ubahBarang,
    hapusBarang,
    filterKategori,
    filterKondisi,
    totalStok,
    totalNilaiInventaris,
    statistikKondisi,
    ringkasanInventaris
};
