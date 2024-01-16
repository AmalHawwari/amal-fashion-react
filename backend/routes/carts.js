const express = require("express");
const { addToCart, getCartByUserId, removeItemFromCart, updateQuantityInCart } = require("../controllers/carts");
const authentication = require("../middleware/authentication");
const cartRouter = express.Router();

cartRouter.put("/", authentication, addToCart);
cartRouter.get("/", authentication, getCartByUserId);
cartRouter.delete("/:productId", authentication, removeItemFromCart);
cartRouter.put("/:productId", authentication, updateQuantityInCart);

module.exports = cartRouter;
