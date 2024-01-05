const express = require("express")
const { addProduct } = require("../controllers/products")

const productRouter = express.Router()

productRouter.post("/", addProduct)

module.exports = productRouter;
