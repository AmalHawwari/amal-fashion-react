const mongoose = require("mongoose");
const cartSchema = new mongoose.Schema({
  user: { type: mongoose.Types.ObjectId, ref: "User" },
  // products: [
  //   {
  //     product: { type: mongoose.Types.ObjectId, ref: "Product" },
  //     quantity: Number,
  //   },
  // ],
  products: [
    {
      product: { type: mongoose.Types.ObjectId, ref: "Product" },
      quantity: { type: Number },
      price : {type:Number}
    },
  ],
});

module.exports = mongoose.model("Cart", cartSchema);
