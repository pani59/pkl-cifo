let inventaris = [
    {
        id: 1,
        name: "Laptop",
        price: 5000000,
        stock: 5,
        condition: "Baik"
    },
    {
        id: 2,
        name: "Printer",
        price: 2000000,
        stock: 2,
        condition: "Rusak"
    },
    {
        id: 3,
        name: "Meja",
        price: 1000000,
        stock: 10,
        condition: "Baik"
    }
];

function tampilkanBarang() {
    console.log("===== DAFTAR INVENTARIS =====");

    inventaris.forEach(function(barang) {
        console.log(barang);
    });
}

function tambahBarang(id, name, price, stock, condition) {
    const barangBaru = {
        id: id,
        name: name,
        price: price,
        stock: stock,
        condition: condition
    };

    inventaris.push(barangBaru);

    return barangBaru;
}

function cariBarang(id) {
    return inventaris.find(function(barang) {
        return barang.id === id;
    });
}

function ubahBarang(id, namaBaru, stokBaru) {
    const barang = cariBarang(id);

    if (barang) {
        barang.name = namaBaru;
        barang.stock = stokBaru;

        return true;
    }

    return false;
}

function hapusBarang(id) {
    const index = inventaris.findIndex(function(barang) {
        return barang.id === id;
    });

    if (index !== -1) {
        inventaris.splice(index, 1);
        return true;
    }

    return false;
}

const hitungTotalStok = () => {
    return inventaris.reduce(function(total, barang) {
        return total + barang.stock;
    }, 0);
};

function tampilkanJumlahBarang() {
    const jumlahBarang = inventaris.length;

    console.log("Jumlah jenis barang: " + jumlahBarang);
}

console.log("\n===== DATA AWAL =====");
tampilkanBarang();

console.log("\n===== TAMBAH BARANG =====");

const hasilTambah = tambahBarang(
    4,
    "Keyboard",
    200000,
    6,
    "Baik"
);

console.log("Barang berhasil ditambahkan:");
console.log(hasilTambah);

console.log("\n===== CARI BARANG =====");

const hasilCari = cariBarang(2);

if (hasilCari) {
    console.log("Barang ditemukan:");
    console.log(hasilCari);
} else {
    console.log("Barang tidak ditemukan");
}

console.log("\n===== UBAH BARANG =====");

const hasilUbah = ubahBarang(1, "Laptop ASUS", 8);

if (hasilUbah) {
    console.log("Data barang berhasil diubah");
} else {
    console.log("Barang tidak ditemukan");
}

console.log("\n===== HAPUS BARANG =====");

const hasilHapus = hapusBarang(3);

if (hasilHapus) {
    console.log("Barang berhasil dihapus");
} else {
    console.log("Barang tidak ditemukan");
}

console.log("\n===== JUMLAH BARANG =====");
tampilkanJumlahBarang();

console.log("\n===== TOTAL STOK =====");
console.log("Total seluruh stok: " + hitungTotalStok());

console.log("\n===== DATA INVENTARIS TERBARU =====");
tampilkanBarang();

console.log("\n===== PROGRAM SELESAI =====");
