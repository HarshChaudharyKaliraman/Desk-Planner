const express = require("express");
const router = express.Router();
const Product = require("../models/Product");

router.post("/", async (req, res) => {
    const {budget, style, usage, deskSize} = req.body;

    try{
        const products = await Product.find({
            price: { $lte: budget},
            style,
            usage,
            space: deskSize
        });
        
        res.json(products);
    } catch (err){
        res.status(500).json({error: "Server error"});
    }
});

module.exports = router;