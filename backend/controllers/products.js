const productModel = require("../models/products")
const axios = require("axios")

// this function to add products

const addProduct = (req, res) => {
    
    const {name, description, price, category, image} = req.body;
    const newProduct = new productModel({
        name,
        description,
        price,
        category,
        image
    })
    newProduct
    .save()
    .then((result)=>{
        console.log(result);
        res.status(201).json({
            success:true,
            message: `product has been added`,
            product: result
        });
    })
    .catch((err)=> {
        res.status(500).json({
            success: false,
            message:`Server Error`,
            error: err.message
        })

    })

}

module.exports = {
    addProduct,
}