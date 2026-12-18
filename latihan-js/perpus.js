const books = [
    {
        title: "Belajar JavaScript",
        author: "Andi",
        year: 2022,
        available: true
    },
    {
        title: "Dasar PHP",
        author: "Budi",
        year: 2019,
        available: false
    },
    {
        title: "Belajar HTML",
        author: "Caca",
        year: 2023,
        available: true
    },
    {
        title: "Dasar CSS",
        author: "Dina",
        year: 2021,
        available: false
    }
];

let jumlahDipinjam = 0;

console.log("SEMUA BUKU");

for (let i = 0; i < books.length; i++) {
    console.log(books[i].title);
}

console.log("BUKU TERSEDIA");

for (let i = 0; i < books.length; i++) {
    if (books[i].available === true) {
        console.log(books[i].title);
    }
}

console.log("Jumlah Buku : " + books.length);

for (let i = 0; i < books.length; i++) {
    if (books[i].available === false) {
        jumlahDipinjam++;
    }
}

console.log("Buku Dipinjam : " + jumlahDipinjam);

console.log("BUKU TERBIT SETELAH 2020");

for (let i = 0; i < books.length; i++) {
    if (books[i].year > 2020) {
        console.log(books[i].title);
    }
}