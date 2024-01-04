const userModel = require("../models/users");

// this function crate a new user
const register = (req, res) => {
    const {firstName, lastName, age, email, password} = req.body;
}