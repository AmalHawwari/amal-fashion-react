const mongoose = require("mongoose");
const productsSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: { type: String},
    price: {type: Number, required: true},
    category: {type:String, required: true},
    inStock: {type: Boolean, default:true},
    image: {type: String}
})

module.exports = mongoose.model("Product", productsSchema);