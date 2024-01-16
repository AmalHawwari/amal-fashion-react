const productModel = require("../models/products");
const axios = require("axios");

// this function to add products

const addProduct = (req, res) => {
  const { name, description, price, category, image } = req.body;
  const newProduct = new productModel({
    name,
    description,
    price,
    category,
    image,
  });
  newProduct
    .save()
    .then((result) => {
      console.log(result);
      res.status(201).json({
        success: true,
        message: `product has been added`,
        product: result,
      });
    })
    .catch((err) => {
      res.status(500).json({
        success: false,
        message: `Server Error`,
        error: err.message,
      });
    });
};

// this function to get all products
const getProducts = (req, res) => {
  productModel
    .find()
    .select("-__v") // we don't want the __v property in our result
    .then((result) => {
      console.log("result---------", result);
      res.status(200).json({
        success: true,
        message: "Products retrieved successfully1",
        products: result,
      });
    })
    .catch((err) => {
      res.status(500).json({
        success: false,
        message: "Something went wrong, please try again.",
        Error: err.message,
      });
    });
};

// this function to delete products by it's Id
const deleteProductById = (req, res) => {
  const productId = req.params.productId;
  productModel
    .findByIdAndDelete({ _id: productId })
    .exec()
    .then((deletedProduct) => {
      res.status(200).json({
        success: true,
        message: `Product with ID ${productId} deleted successfully`,
        deletedProduct: deletedProduct,
      });
    })
    .catch((err) => {
      res.status(500).json({
        success: false,
        message: "Something went wrong, please try again.",
        Error: err.message,
      });
    });
};

// this function to get products by category
const getProductsbyCategory = (req, res) => {
  const { category } = req.params;
  productModel
    .find({ category })
    .exec()
    .then((result) => {
      res.status(200).json({
        success: true,
        message: `products retrieved successfully2`,
        products: result,
      });
    })
    .catch((err) => {
      res.status(500).json({
        success: false,
        message: "Something went wrong, please try again.",
        error: err.message,
      });
    });
};

// this function to search on items using regex
const searchItems = (req, res) => {
  const { name } = req.params
  console.log("input======", name);
  const regexPattern = new RegExp(name, "i");
  // console.log("regex pattern ", regexPattern);
  productModel
    .find({ name: regexPattern })
    .then((result) => {
      if (result.length === 0) {
        return res.status(404).json({
          success: false,
          message: "No item found!",
        });
      } else {
        res.status(200).json({
          success: true,
          message: `items found successfully{{{}}}`,
          items: result,
          // items: name,
        });
      }
    })
    .catch((err) => {
      res.status(500).json({
        success: false,
        message: "Error in searching the items",
        error: err,
      });
    });
};

module.exports = {
  addProduct,
  getProducts,
  deleteProductById,
  getProductsbyCategory,
  searchItems,
};
