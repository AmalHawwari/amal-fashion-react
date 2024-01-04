const express = require("express");
const { register } = require("../controllers/users");
//define router
const userRouter = express.Router();


userRouter.post("/register", register);

module.exports = userRouter;