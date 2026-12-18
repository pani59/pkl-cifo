let inventaris = [
    { id: 1, 
      name: "Laptop", 
      price: 5000000, 
      stock: 5, 
      condition: "Baik" 
    },
    { id: 2, 
      name: "Printer", 
      price: 2000000, 
      stock: 2, 
      condition: "Rusak" 
    },
    { id: 3, 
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

tampilkanBarang();

console.log("\n===== TAMBAH BARANG =====");
console.log(tambahBarang(4, "Keyboard", 200000, 6, "Baik"));

console.log("\n===== CARI BARANG =====");
console.log(cariBarang(2));

console.log("\n===== UBAH BARANG =====");
console.log(ubahBarang(1, "Laptop ASUS", 8));

console.log("\n===== HAPUS BARANG =====");
console.log(hapusBarang(3));

console.log("\n===== DATA TERBARU =====");
tampilkanBarang();