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

function tambahBarang(name, category, price, stock, condition) {

    if (!name || !category || !condition ||
        !Number.isFinite(price) || !Number.isFinite(stock) ||
        price <= 0 || stock < 0 ||
        !Number.isInteger(stock) ||
        !["Baik", "Rusak"].includes(condition)) {
        console.log("Input barang tidak valid!");
        return false;
    }

    const idBaru = inventaris.length > 0
        ? Math.max(...inventaris.map((barang) => barang.id)) + 1
        : 1;

    const barangBaru = {
        id: idBaru,
        name: name,
        category: category,
        price: price,
        stock: stock,
        condition: condition
    };

    inventaris.push(barangBaru);

    console.log("Barang berhasil ditambahkan!");
    return barangBaru;
}

function cariBarang(id) {
    const barang = inventaris.find((item) => item.id === id);

    if (!barang) {
        console.log("Barang dengan ID tersebut tidak ditemukan!");
        return null;
    }

    return barang;
}

function ubahBarang(id, dataBaru) {
    const barang = cariBarang(id);

    if (!barang) {
        return false;
    }

    const { name, category, price, stock, condition } = dataBaru;

    if (
        typeof name !== "string" || !name.trim() ||
        typeof category !== "string" || !category.trim() ||
        !Number.isFinite(price) || price <= 0 ||
        !Number.isInteger(stock) || stock < 0 ||
        !["Baik", "Rusak"].includes(condition)
    ) {
        console.log("Data perubahan tidak valid!");
        return false;
    }

    barang.name = name;
    barang.category = category;
    barang.price = price;
    barang.stock = stock;
    barang.condition = condition;

    console.log("Data barang berhasil diubah!");
    return true;
}

function hapusBarang(id) {
    const index = inventaris.findIndex((item) => item.id === id);

    if (index === -1) {
        console.log("Barang tidak ditemukan!");
        return false;
    }

    inventaris.splice(index, 1);

    console.log("Barang berhasil dihapus!");
    return true;
}

function filterKategori(kategori) {
    return inventaris.filter((barang) =>
        barang.category.toLowerCase() === kategori.toLowerCase()
    );
}

function filterKondisi(kondisi) {
    return inventaris.filter((barang) =>
        barang.condition.toLowerCase() === kondisi.toLowerCase()
    );
}

function totalStok() {
    return inventaris.reduce((total, barang) => {
        return total + barang.stock;
    }, 0);
}

function totalNilai() {
    return inventaris.reduce((total, barang) => {
        return total + (barang.price * barang.stock);
    }, 0);
}

function statistikKondisi() {
    const baik = inventaris.filter((barang) =>
        barang.condition === "Baik"
    ).length;

    const rusak = inventaris.filter((barang) =>
        barang.condition === "Rusak"
    ).length;

    return {
        baik: baik,
        rusak: rusak
    };
}

module.exports = {
    inventaris,
    tampilkanBarang,
    tambahBarang,
    cariBarang,
    ubahBarang,
    hapusBarang,
    filterKategori,
    filterKondisi,
    totalStok,
    totalNilai,
    statistikKondisi
};