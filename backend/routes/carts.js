const express = require("express");
const { addToCart, getCartByUserId } = require("../controllers/carts");
const authentication = require("../middleware/authentication");
const cartRouter = express.Router();

cartRouter.post("/", authentication, addToCart);
cartRouter.get("/:id", authentication, getCartByUserId);

module.exports = cartRouter;
