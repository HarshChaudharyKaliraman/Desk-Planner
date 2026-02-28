const mongoose = require("mongoose");

console.log("Product model loaded");

const productSchema = new mongoose.Schema({
    name: String,
    category: String,
    price: Number,
    style: String,
    usage: String,
    space: String
}, {
    collection: "products"
});

module.exports = mongoose.model("Product", productSchema);