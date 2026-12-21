const inventaris = [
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
    },
    {
        id: 4,
        name: "Kursi",
        price: 500000,
        stock: 0,
        condition: "Rusak"
    },
    {
        id: 5,
        name: "Proyektor",
        price: 3500000,
        stock: 3,
        condition: "Baik"
    }
];

console.log("==================================");
console.log("          FOREACH");
console.log("==================================");

inventaris.forEach(function(barang) {
    console.log("Nama barang: " + barang.name);
});

console.log("\n===== MAP =====");

const namaBarang = inventaris.map((barang) => {
    return barang.name;
});

console.log(namaBarang);

console.log("\n===== FILTER =====");

const barangRusak = inventaris.filter((barang) => {
    return barang.condition === "Rusak";
});

console.log(barangRusak);

console.log("\n===== FIND =====");

const hasilCari = inventaris.find((barang) => {
    return barang.id === 2;
});

console.log(hasilCari);

console.log("\n===== SOME =====");

const stokKosong = inventaris.some((barang) => {
    return barang.stock === 0;
});

console.log("Apakah ada stok kosong? " + stokKosong);

console.log("\n===== REDUCE =====");

const totalNilai = inventaris.reduce((total, barang) => {
    return total + (barang.price * barang.stock);
}, 0);

console.log("Total nilai inventaris: Rp" + totalNilai);

console.log("\n===== CALLBACK BIASA =====");

inventaris.forEach(function(barang) {
    console.log("Nama barang: " + barang.name);
});

console.log("\n===== CALLBACK ARROW =====");

inventaris.forEach((barang) => {
    console.log("Nama barang: " + barang.name);
});

console.log("\n===== PROGRAM SELESAI =====");
