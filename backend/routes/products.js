const express = require("express");
const {
  addProduct,
  getProductsbyCategory,
  getProducts,
  deleteProductById,
  searchItems,
} = require("../controllers/products");
const authorization = require("../middleware/authorization");
const authentication = require("../middleware/authentication");

const productRouter = express.Router();

productRouter.post("/",authentication ,authorization("ADD_ITEMS"), addProduct);
productRouter.get("/", getProducts);
productRouter.delete("/:productId",authentication, authorization("DELETE_ITEMS"), deleteProductById);
productRouter.get("/:category", getProductsbyCategory);
productRouter.get("/search/:name", searchItems);

module.exports = productRouter;
