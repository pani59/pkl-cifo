const barang = [
    { nama: "Laptop",
      harga: 5000000,
      kondisi: "Baik" 
    },
    { nama: "Proyektor", 
      harga: 3500000, 
      kondisi: "Rusak" 
    },
    { nama: "Meja", 
      harga: 1000000, 
      kondisi: "Baik" 
    },
    { nama: "Kursi", 
      harga: 500000, 
      kondisi: "Baik" 
    },
    { nama: "Printer", 
      harga: 2000000, 
      kondisi: "Rusak" 
    }
];

console.log("===== STATUS BARANG =====");

for (let i = 0; i < barang.length; i++) {

    if (barang[i].kondisi === "Baik") {
        console.log(barang[i].nama + " : Layak digunakan");
    } else {
        console.log(barang[i].nama + " : Perlu diperbaiki");
    }
}

console.log("\n===== KATEGORI HARGA =====");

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

console.log("\n===== DAFTAR BARANG =====");

let nomor = 0;

while (nomor < barang.length) {
    console.log(`${nomor + 1}. ${barang[nomor].nama}`);
    nomor++;
}

console.log("\n===== MENU INVENTARIS =====");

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
}