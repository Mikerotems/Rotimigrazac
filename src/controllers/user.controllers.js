const UserModel = require("../models/model")

const getAllUsers = async (req, res) =>{
    const users = await UserModel.find();
    return res.status(200).json(users);
}
const getOneUser = async (req, res) =>{
    const id = req.params.id;
    const user = await UserModel.findById(id);

    if (!user){
        return res.status(400).json({error: "user not found"})
    }
    return res.status(200).json(user);
}
const deleteUser = async (req, res) =>{
    const user = await UserModel.findById(id);
    const id = req.params.id;
    if (!user){
        return res.status(400).json({error: "user not found"})
    }
    await UserModel.findByIdAndDelete(id);
    return res.status(200).json("user with id: " + id + "is successfully deleted");
}
const createUser = async (req, res) =>{
    const userName = req.body.userName;
    const pin = req.body.pin;
    const email = req.body.email;

    if (!userName || !pin || !email) {
        return res.status(400).json({ error: "please fill all fields" });
    }
}

module.exports = { getAllUsers, getOneUser, deleteUser, createUser}
