const cartModel = require("../models/carts");

// Function to add items to the cart without replacing the existing data
const addToCart = (req, res) => {
  const { user, products } = req.body;
  console.log("User ID in Request Body:", user);

  // Find the cart by user ID
  cartModel
    .findOne({ user })
    .populate("products.product")
    .exec()
    .then((cartData) => {
      if (!cartData) {
        // If no cart exists, create a new one with the provided products
        const newCart = new cartModel({ user, products });
        return newCart.save();
      }

      // Iterate through the new products
      products.forEach((newProduct) => {
        // Find the existing product in the cart
        const existingProduct = cartData.products.find(
          (item) =>
            item.product._id.toString() === newProduct.product.toString()
        );
        if (!existingProduct) {
          // If the product is not in the cart, add it
          cartData.products.push(newProduct);
        } else {
          // If the product is in the cart, update its quantity
          existingProduct.quantity += newProduct.quantity;
        }
      });

      // Save the updated cart
      return cartData.save();
    })
    .then((result) => {
      res.status(200).json({
        success: true,
        message: `Item(s) added successfully to the cart`,
        cart: result,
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

// Function to get the cart by user ID
const getCartByUserId = (req, res) => {
  const userId = req.params.id;

  cartModel
    .findOne({ user: userId })
    .populate("products.product")
    .exec()
    .then((cart) => {
      if (!cart || cart.products.length === 0) {
        return res.status(404).json({
          success: false,
          message: "The cart is empty",
        });
      }

      res.status(200).json({
        success: true,
        message: "Cart retrieved successfully",
        cart,
      });
    })
    .catch((err) => {
      res.status(500).json({
        success: false,
        message: "Server Error",
        err: err.message,
      });
    });
};

// this function to delete items from cart by its id
const removeItemFromCart = (req, res) => {
  // getting data from request body and params
  const {user, productId} = req.params;
  cartModel
    .findOne({user})
    .populate("products.product")
    .exec()
    .then((cartData) => {
      // Find the index of the product to be removed
      const indexToRemove = cartData.products.findIndex((item)=>{
        return item.product._id == productId;
      }) 
      if (indexToRemove === -1) {
        return res.status(404).json({
          success: false,
          message: `Product with ID ${productId} not found in user's cart`
          });
      }
      // Remove the item from products array using the index
      cartData.products.splice(indexToRemove, 1);
      cartData.save().then((result)=>{
      res.status(200).json({
        success: true,
        message: "Product has been removed from your cart",
        cart: result
      });
    })
    .catch((err) => {
      res.status(500).json({
        success: false,
        message: "Server Error",
        err: err.message,
      });
    });
})}

module.exports = {
  addToCart,
  getCartByUserId,
  removeItemFromCart,
};
