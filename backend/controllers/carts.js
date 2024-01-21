const cartModel = require("../models/carts");

// Function to add items to the cart without replacing the existing data
const addToCart = (req, res) => {
  const user_id = req.token.userId;
  const { product } = req.body;
  const quantity = 1;

  // Find the cart by user ID
  cartModel
    .findOne({ user: user_id })
    .then((cartData) => {
      // Find the existing product in the cart
      const existingProduct = cartData.products.find(
        (item) => item.product.toString() === product.toString()
      );

      if (!existingProduct) {
        // If the product is not in the cart, add it
        return cartModel.findOneAndUpdate(
          { user: user_id },
          {
            $push: {
              products: {
                product,
                quantity,
              },
            },
          },
          { new: true }
        );
      } else {
        // If the product is in the cart, show a message that it's already added
        res.status(200).json({
          success: true,
          message: "Product is already in the cart",
          cart: cartData,
        });
        return null; 
      }
    })
    .then((result) => {
      if (result) {
        res.status(200).json({
          success: true,
          message: "Item added successfully to the cart",
          cart: result,
        });
      }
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
  const userId = req.token.userId;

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
  const user = req.token.userId;
  const { productId } = req.params;
  cartModel
    .findOne({ user })
    .populate("products.product")
    .exec()
    .then((cartData) => {
      // Find the index of the product to be removed
      const indexToRemove = cartData.products.findIndex((item) => {
        return item.product._id == productId;
      });
      if (indexToRemove === -1) {
        return res.status(404).json({
          success: false,
          message: `Product with ID ${productId} not found in user's cart`,
        });
      }
      // Remove the item from products array using the index
      cartData.products.splice(indexToRemove, 1);
      cartData
        .save()
        .then((result) => {
          res.status(200).json({
            success: true,
            message: "Product has been removed from your cart",
            cart: result,
          });
        })
        .catch((err) => {
          res.status(500).json({
            success: false,
            message: "Server Error",
            err: err.message,
          });
        });
    });
};
// this function to change the quantity for each item
const updateQuantityInCart = (req, res) => {
  const user = req.token.userId;
  const { productId } = req.params;
  const { newQuantity } = req.body;
  console.log("ProductId", productId);
  console.log("productQ", newQuantity);
  // find the cart by userId
  cartModel
    .findOne({ user })
    .populate("products.product")
    .exec()
    .then((cartData) => {
      const productToUpdate = cartData.products.find((item) => {
        return item.product._id.toString() === productId;
      });
      if (!productToUpdate) {
        return res.status(404).json({
          success: false,
          message: `The product with ID ${productId} is not found in your cart`,
        });
      }
      if (newQuantity === 0) {
        // if the new quantity is zero, remove the item from the cart
        cartData.products = cartData.products.filter(
          (item) => item !== productToUpdate
        );
      } else {
        // update the quantity of the product
        productToUpdate.quantity = newQuantity;
      }
      //save the updated cart.
      return cartData.save();
    })
    .then((result) => {
      res.status(200).json({
        success: true,
        message: `Quantity updated successfully in the cart`,
        cart: result,
      });
    })
    .catch((err) => {
      res.status(500).json({
        success: false,
        message: `Something went wrong, please try again.`,
        Error: err.message,
      });
    });
};
//this function to remove cart
const removeCart = (req, res)=>{
  const user = req.token.userId;
  // console.log(user,"user");
cartModel
.findOneAndUpdate({user}, {products: []} , {new: true})
.exec()
.then((result)=>{

  res.status(200).json({
    success :true ,
    message: "tems removed successfully",
    result: result
    })   
})
.catch((err)=>{
  res.status(500).json({
    sucess:false ,
    message:"Error occured while removing items" ,
    error:err
  })
})


}

module.exports = {
  addToCart,
  getCartByUserId,
  removeItemFromCart,
  updateQuantityInCart,
  removeCart
};
