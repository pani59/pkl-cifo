const assets = require("../data/assets");

function validateAsset(data, isUpdate = false) {
    const errors = [];

    const allowedFields = [
        "name",
        "category",
        "price",
        "stock",
        "condition"
    ];

    if (isUpdate && "id" in data) {
        errors.push("ID tidak boleh diubah");
    }

    const fields = isUpdate
        ? Object.keys(data)
        : allowedFields;

    for (const field of fields) {

        if (!allowedFields.includes(field)) {
            errors.push(`Field ${field} tidak diizinkan`);
            continue;
        }

        if (
            ["name", "category", "condition"].includes(field)
        ) {
            if (
                typeof data[field] !== "string" ||
                data[field].trim() === ""
            ) {
                errors.push(`${field} wajib diisi berupa teks`);
            }
        }

        if (field === "price") {
            if (
                typeof data[field] !== "number" ||
                !Number.isFinite(data[field]) ||
                data[field] < 0
            ) {
                errors.push("Harga harus angka minimal 0");
            }
        }

        if (field === "stock") {
            if (
                typeof data[field] !== "number" ||
                !Number.isInteger(data[field]) ||
                data[field] < 0
            ) {
                errors.push("Stok harus angka bulat minimal 0");
            }
        }
    }

    if (isUpdate && Object.keys(data).length === 0) {
        errors.push("Data perubahan tidak boleh kosong");
    }

    return errors;
}


const getAssets = (req, res) => {
    let result = assets;

    const { category, condition } = req.query;

    if (category) {
        result = result.filter(item =>
            item.category.toLowerCase() === category.toLowerCase()
        );
    }

    if (condition) {
        result = result.filter(item =>
            item.condition.toLowerCase() === condition.toLowerCase()
        );
    }

    res.status(200).json(result);
};


const getAssetById = (req, res) => {
    const id = Number(req.params.id);

    const asset = assets.find(item => item.id === id);

    if (!asset) {
        return res.status(404).json({
            message: "Barang tidak ditemukan"
        });
    }

    res.status(200).json(asset);
};


const createAsset = (req, res) => {
    const data = req.body;

    if (
        data === null ||
        typeof data !== "object" ||
        Array.isArray(data)
    ) {
        return res.status(400).json({
            message: "Data harus berupa object"
        });
    }

    const errors = validateAsset(data);

    if (errors.length > 0) {
        return res.status(400).json({
            message: "Input tidak valid",
            errors
        });
    }

    const newAsset = {
        ...data,
        id: Math.max(0, ...assets.map(item => item.id)) + 1
    };

    assets.push(newAsset);

    res.status(201).json({
        message: "Barang berhasil ditambahkan",
        data: newAsset
    });
};


const updateAsset = (req, res) => {
    const id = Number(req.params.id);

    const asset = assets.find(item => item.id === id);

    if (!asset) {
        return res.status(404).json({
            message: "Barang tidak ditemukan"
        });
    }

    const data = req.body;

    if (
        data === null ||
        typeof data !== "object" ||
        Array.isArray(data)
    ) {
        return res.status(400).json({
            message: "Data harus berupa object"
        });
    }

    const errors = validateAsset(data, true);

    if (errors.length > 0) {
        return res.status(400).json({
            message: "Input tidak valid",
            errors
        });
    }

    Object.assign(asset, data);

    res.status(200).json({
        message: "Barang berhasil diperbarui",
        data: asset
    });
};


const deleteAsset = (req, res) => {
    const id = Number(req.params.id);

    const index = assets.findIndex(item => item.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Barang tidak ditemukan"
        });
    }

    assets.splice(index, 1);

    res.status(200).json({
        message: "Barang berhasil dihapus"
    });
};



module.exports = {
    getAssets,
    getAssetById,
    createAsset,
    updateAsset,
    deleteAsset
};