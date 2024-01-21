const express = require("express");
const { addToCart, getCartByUserId, removeItemFromCart, updateQuantityInCart, removeCart } = require("../controllers/carts");
const authentication = require("../middleware/authentication");
const cartRouter = express.Router();

cartRouter.put("/", authentication, addToCart);
cartRouter.get("/", authentication, getCartByUserId);
cartRouter.delete("/:productId", authentication, removeItemFromCart);
cartRouter.delete("/", authentication, removeCart);
cartRouter.put("/:productId", authentication, updateQuantityInCart);

module.exports = cartRouter;
