const express = require("express");
const userRouter =  express.Router();
const bcypt = require("bcrypt");
const { getAllUsers, getOneUser, deleteUser, createUser } = require("../controllers/user.controllers");

userRouter.get("/all", getAllUsers);
userRouter.get("/users/:id", getOneUser);
userRouter.delete("/users/:id", deleteUser);
userRouter.post("/create", createUser);

module.exports = userRouter;

