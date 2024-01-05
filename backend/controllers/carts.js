const cartModel = require("../models/carts");

const addToCart = (req, res) => {
  const { user, products } = req.body;
  const newCart = new cartModel({
    user: user._id,
    products: products,
  });
  console.log(newCart);
  // if the user already has a cart then just push the new item into it
  cartModel.findOne({ user: user._id })
  .then((cartData)=>{
    if(!cartData){
        return newCart.save()
        .then((result)=>{
            res.status(201).json({
                success:true,
                message: `Item added successfully to the cart`,
                cart: result
            })
        })
        }else{
            cartData.products = [...cartData.products, ...products]
            return cartData.save()
            .then((result)=>{
                res.status(201).json({
                    success: true,
                    message:"Item added successfully to the cart",
                    cart: result
                })
            })
        }
  })
  .catch((err)=>{
    res.status(500).json({
        success: false,
        message:"Something went wrong, please try again.",
        Error: err.message
    })
  })


};
