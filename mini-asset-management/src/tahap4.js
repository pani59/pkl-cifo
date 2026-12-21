const inventaris = [
    {
        id: 1,
        name: "Laptop",
        category: "Elektronik",
        price: 5000000,
        stock: 5,
        condition: "Baik"
    },
    {
        id: 2,
        name: "Komputer",
        category: "Elektronik",
        price: 4500000,
        stock: 4,
        condition: "Baik"
    },
    {
        id: 3,
        name: "Printer",
        category: "Elektronik",
        price: 2000000,
        stock: 2,
        condition: "Rusak"
    },
    {
        id: 4,
        name: "Proyektor",
        category: "Elektronik",
        price: 3500000,
        stock: 3,
        condition: "Baik"
    },
    {
        id: 5,
        name: "Meja",
        category: "Furniture",
        price: 1000000,
        stock: 10,
        condition: "Baik"
    },
    {
        id: 6,
        name: "Kursi",
        category: "Furniture",
        price: 500000,
        stock: 15,
        condition: "Baik"
    },
    {
        id: 7,
        name: "Speaker",
        category: "Elektronik",
        price: 750000,
        stock: 2,
        condition: "Rusak"
    },
    {
        id: 8,
        name: "Mouse",
        category: "Aksesoris",
        price: 100000,
        stock: 8,
        condition: "Baik"
    },
    {
        id: 9,
        name: "Keyboard",
        category: "Aksesoris",
        price: 200000,
        stock: 6,
        condition: "Baik"
    },
    {
        id: 10,
        name: "Scanner",
        category: "Elektronik",
        price: 1500000,
        stock: 1,
        condition: "Baik"
    }
];

console.log("==================================");
console.log("          DATA INVENTARIS");
console.log("==================================");

inventaris.forEach(function(barang) {
    console.log("-------------------------");
    console.log("ID        : " + barang.id);
    console.log("Nama      : " + barang.name);
    console.log("Kategori  : " + barang.category);
    console.log("Harga     : Rp" + barang.price);
    console.log("Stok      : " + barang.stock);
    console.log("Kondisi   : " + barang.condition);
});

inventaris[0].stock = 10;

inventaris[1].condition = "Rusak";

inventaris[0].location = "Lab Komputer";

console.log("\n==================================");
console.log("       DATA SETELAH DIUBAH");
console.log("==================================");

console.log("\n===== BARANG PERTAMA =====");
console.log(inventaris[0]);

console.log("\n===== BARANG KEDUA =====");
console.log(inventaris[1]);

console.log("\n===== PROGRAM SELESAI =====");
