const express = require("express");
const { register, login } = require("../controllers/users");
//define router
const userRouter = express.Router();


userRouter.post("/register", register);
userRouter.post("/login", login)

module.exports = userRouter;