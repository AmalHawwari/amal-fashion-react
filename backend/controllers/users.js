const userModel = require("../models/users");

// this function crate a new user
const register = (req, res) => {
  const { firstName, lastName, age, email, password } = req.body;
  const user = new userModel({
    firstName,
    lastName,
    age,
    email,
    password,
    role: "6596f1378cb980fcfbf7bf9f",
  });
  // save the user to database
  user
    .save()
    .then((result) => {
      res.status(201).json({
        success: true,
        message: `Account Created Successfully`,
        user: result,
      });
    })
    .catch((err) => {
      if (err.keyPattern) {
        return res.status(409).json({
          success: false,
          message: "The email already exists",
        });
      }
      res.status(500).json({
        success: false,
        message:"Server Error",
        err: err.message
      });
    });
};

// this function checks user login credentials
const login = (req, res) => {
    
}

module.exports = {
    register,
}

