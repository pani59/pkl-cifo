const http = require("http");
const fs = require("fs/promises");
const path = require("path");

const filePath = path.join(__dirname, "../data/assets.json");

const PORT = 3000;


async function bacaData() {
    const data = await fs.readFile(filePath, "utf8");
    return JSON.parse(data);
}


async function simpanData(data) {
    await fs.writeFile(
        filePath,
        JSON.stringify(data, null, 4),
        "utf8"
    );
}


function kirimResponse(res, statusCode, data) {
    res.writeHead(statusCode, {
        "Content-Type": "application/json"
    });

    res.end(JSON.stringify(data));
}


function bacaBody(req) {
    return new Promise((resolve, reject) => {
        let body = "";

        req.on("data", chunk => {
            body += chunk;
        });

        req.on("end", () => {
            try {
                const data = body ? JSON.parse(body) : {};

                if (
                    !data ||
                    typeof data !== "object" ||
                    Array.isArray(data)
                ) {
                    return reject(
                        new Error("Body harus berupa JSON object")
                    );
                }

                resolve(data);

            } catch (error) {
                reject(new Error("JSON tidak valid"));
            }
        });

        req.on("error", reject);
    });
}


function validasiBarang(barang) {

    const wajib = [
        "name",
        "category",
        "price",
        "stock",
        "condition"
    ];

    for (const field of wajib) {

        if (
            barang[field] === undefined ||
            barang[field] === null ||
            barang[field] === ""
        ) {
            return `Field ${field} wajib diisi`;
        }
    }

    if (
        typeof barang.name !== "string" ||
        typeof barang.category !== "string" ||
        typeof barang.condition !== "string" ||
        !barang.name.trim() ||
        !barang.category.trim() ||
        !barang.condition.trim()
    ) {
        return "Nama, kategori, dan kondisi harus berupa teks";
    }

    if (
        !Number.isFinite(barang.price) ||
        barang.price <= 0
    ) {
        return "Harga harus berupa angka lebih dari 0";
    }

    if (
        !Number.isInteger(barang.stock) ||
        barang.stock < 0
    ) {
        return "Stok harus berupa bilangan bulat minimal 0";
    }

    return null;
}


const server = http.createServer(async (req, res) => {

    try {

        const url = new URL(
            req.url,
            `http://${req.headers.host || "localhost"}`
        );

        const method = req.method;
        const pathname = url.pathname;

        
        if (method === "GET" && pathname === "/") {

            return kirimResponse(res, 200, {
                message: "Server inventaris berhasil dijalankan"
            });

        }

        
        const inventaris = await bacaData();

        if (!Array.isArray(inventaris)) {
            throw new Error("Data inventaris tidak valid");
        }

        
        if (method === "GET" && pathname === "/assets") {

            const category = url.searchParams.get("category");

            let hasil = inventaris;

            if (category) {
                hasil = inventaris.filter(barang =>
                    barang.category.toLowerCase() ===
                    category.toLowerCase()
                );
            }

            return kirimResponse(res, 200, {
                message: "Data inventaris berhasil diambil",
                data: hasil
            });

        }

        
        const cocok = pathname.match(/^\/assets\/(\d+)$/);

        
        if (method === "GET" && cocok) {

            const id = Number(cocok[1]);

            const barang = inventaris.find(
                item => item.id === id
            );

            if (!barang) {
                return kirimResponse(res, 404, {
                    message: "Barang tidak ditemukan"
                });
            }

            return kirimResponse(res, 200, {
                message: "Barang berhasil ditemukan",
                data: barang
            });

        }

        
        if (method === "POST" && pathname === "/assets") {

            const body = await bacaBody(req);

            const error = validasiBarang(body);

            if (error) {
                return kirimResponse(res, 400, {
                    message: error
                });
            }

            
            const idBaru = inventaris.length > 0
                ? Math.max(...inventaris.map(item => item.id)) + 1
                : 1;

            const barangBaru = {
                id: idBaru,
                name: body.name,
                category: body.category,
                price: body.price,
                stock: body.stock,
                condition: body.condition
            };

            
            inventaris.push(barangBaru);

            await simpanData(inventaris);

            return kirimResponse(res, 201, {
                message: "Barang berhasil ditambahkan",
                data: barangBaru
            });

        }

        
        if (method === "PATCH" && cocok) {

            const id = Number(cocok[1]);

            const index = inventaris.findIndex(
                item => item.id === id
            );

            if (index === -1) {
                return kirimResponse(res, 404, {
                    message: "Barang tidak ditemukan"
                });
            }

            const body = await bacaBody(req);

            const fieldDiizinkan = [
                "name",
                "category",
                "price",
                "stock",
                "condition"
            ];

            const fieldTidakDiizinkan = Object.keys(body).filter(
                field => !fieldDiizinkan.includes(field)
            );

            if (fieldTidakDiizinkan.length > 0) {
                return kirimResponse(res, 400, {
                    message: "Terdapat field yang tidak diizinkan"
                });
            }

            if (Object.keys(body).length === 0) {
                return kirimResponse(res, 400, {
                    message: "Data yang diubah tidak boleh kosong"
                });
            }

            const barangUpdate = {
                ...inventaris[index],
                ...body
            };

            const error = validasiBarang(barangUpdate);

            if (error) {
                return kirimResponse(res, 400, {
                    message: error
                });
            }

            inventaris[index] = barangUpdate;

            await simpanData(inventaris);

            return kirimResponse(res, 200, {
                message: "Barang berhasil diubah",
                data: barangUpdate
            });

        }

        
        if (method === "DELETE" && cocok) {

            const id = Number(cocok[1]);

            const index = inventaris.findIndex(
                item => item.id === id
            );

            if (index === -1) {
                return kirimResponse(res, 404, {
                    message: "Barang tidak ditemukan"
                });
            }

            const barangDihapus = inventaris.splice(index, 1)[0];

            await simpanData(inventaris);

            return kirimResponse(res, 200, {
                message: "Barang berhasil dihapus",
                data: barangDihapus
            });

        }

        
        return kirimResponse(res, 404, {
            message: "Endpoint tidak ditemukan"
        });

    } catch (error) {

        const statusCode = [
            "JSON tidak valid",
            "Body harus berupa JSON object"
        ].includes(error.message) ? 400 : 500;

        return kirimResponse(res, statusCode, {
            message: error.message ||
                "Terjadi kesalahan pada server"
        });

    }

});


server.listen(PORT, () => {
    console.log(
        `Server berjalan di http://localhost:${PORT}`
    );
});
