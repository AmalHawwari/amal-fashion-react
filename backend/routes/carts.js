const express = require("express");
const { addToCart, getCartByUserId, removeItemFromCart } = require("../controllers/carts");
const authentication = require("../middleware/authentication");
const cartRouter = express.Router();

cartRouter.post("/", authentication, addToCart);
cartRouter.get("/:id", authentication, getCartByUserId);
cartRouter.delete("/:user/:productId", authentication, removeItemFromCart)

module.exports = cartRouter;
