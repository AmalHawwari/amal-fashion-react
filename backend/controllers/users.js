const userModel = require("../models/users");
const cartModel = require("../models/carts");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// Function to register a new user
const register = async (req, res) => {
  const { firstName, lastName, age, email, password } = req.body;

  try {
    // Create a new user
    const user = new userModel({
      firstName,
      lastName,
      age,
      email,
      password,
      role: "6596f1378cb980fcfbf7bf9f",
    });

    // Save the user to the database
    const savedUser = await user.save();

    // Create an empty cart for the user
    const userCart = new cartModel({
      user: savedUser._id,
      products: [],
    });

    // Save the empty cart to the database
    await userCart.save();

    // Respond with success message and user details
    res.status(201).json({
      success: true,
      message: `Account Created Successfully`,
      user: savedUser,
    });
  } catch (err) {
    // Handle errors during user creation or cart creation
    if (err.keyPattern) {
      return res.status(409).json({
        success: false,
        message: "The email already exists",
      });
    }
    res.status(500).json({
      success: false,
      message: "Server Error",
      err: err.message,
    });
  }
};

// this function checks user login credentials
const login = (req, res) => {
  const password = req.body.password;
  const email = req.body.email.toLowerCase();
  userModel
    .findOne({ email })
    .populate("role", "-_id-__v")
    .then(async (result) => {
      // invalid email
      if (!result) {
        return res.status(403).json({
          success: false,
          message:
            "The email doesn't exist or The password you’ve entered is incorrect",
        });
      }
      try {
        const valid = await bcrypt.compare(password, result.password);
        // invalid password
        if (!valid) {
          return res.status(403).json({
            success: false,
            message:
              "The email doesn't exist or The password you’ve entered is incorrect",
          });
        }
        console.log(result);
        const paylod = {
          userId: result._id,
          user: result.firstName,
          role: result.role,
        };
        const options = {
          expiresIn: "1h",
        };
        // create Token
        const token = jwt.sign(paylod, process.env.SECRET, options);
        res.status(200).json({
          success: true,
          message: `Valid login credentials`,
          token: token,
        });
        console.log(token);
      } catch (error) {
        throw new Error(error.message);
      }
    })
    .catch((err) => {
      res.status(500).json({
        success: false,
        message: `Server Error`,
        error: err.message,
      });
    });
};

module.exports = {
  register,
  login,
};
