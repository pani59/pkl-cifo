const express = require("express");
const router = express.Router();


const {
    getAssets,
    getAssetById,
    createAsset,
    updateAsset,
    deleteAsset
} = require("../controllers/asset.controller");



router.get("/", getAssets);


router.get("/:id", getAssetById);


router.post("/", createAsset);


router.patch("/:id", updateAsset);


router.delete("/:id", deleteAsset);


module.exports = router;