
const route = require("express").Router();
const User = require("../Models/user-model");
const userController = require("../Controllers/user-Controllers");
const tokenAuth = require("../middlewares/tokenAuth");

route.route("/")
.get(tokenAuth,userController.getUsers);

route.route("/register")
.post(userController.register);

route.route("/login")
.post(userController.login);

module.exports = route;
