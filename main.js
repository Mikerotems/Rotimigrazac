const express = require("express");
// const Math = express.Math();
const dotenv = require("dotenv");
const bcrypt = require("bcrypt");
const nodemailer = require("nodemailer");
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");
const userRouter = require("./src/routes/user.routes");
const UserModel = require("./src/models/model");
dotenv.config();

const app = express();
port = 4190;
app.use(express.json());

const connectDb = async () =>{
    const connectUrl = "mongodb://localhost:27017/dump" || process.env.DB_URL;
    await mongoose.connect(connectUrl);
    console.log("db connected");
}
connectDb();

app.use(userRouter);

//  const otp = ${Math.floor (Math.random() * 10000)}.padStart(4, 0);

    // hash otp
    const hashedOtp = await bcrypt.hash(otp, 10);
    console.log({ otp })

    // TODO: send the plain text otp to user email
    try {
        const info = await transporter.sendMail({
            from: '"Grazac Team" <mikerotems@gmail.com>', // sender address
            to: email, // list of recipients
            subject: "Hello New User", // subject line
            html: <b>This is your OTP ${otp}</b>, // HTML body
        });

        console.log("Message sent: %s", info.messageId);
    } catch (err) {
        console.error("Error while sending mail:", err);
    }

const hashedPin = await bcrypt.hash(pin, 10);
    console.log({ hashedPin });

const newUser = UserModel.create({
    userName,
    pin:hashedPin,
    email
});
const dataInfo = {
    userName = newUser.userName,
    email = newUser.email
}
return res(200).json(newUser);


app.post("/signUp", async(req, res) =>{
const{userName, pin, email} = req.body;

if (!userName || !pin || !email){
    return res.status(400).json({message: "please fill all field", data: null});
}
const emailUsed = await UserModel.findOne({email});
if (emailUsed){
    return res.status(409).json({message: "Email is aleady taken", data: null});
}
const user = await UserModel.create({
    userName,
    pin: hashedPin,
    email
})
return res.status(201).json({message:"user created successfully", data: null});
})

app.post("/verify", async (req, res) =>{
    const {otp, email} = req.body;
    if (!email){
        return res.status(400).json({message: "please fill all fields", data: null})
    }
    const user = UserModel.findOne(email)
    if (!user){
        return res.status(404).json({message: "User not found", data: null});
    }
    if (user.isVerified){
        return res.status(400).json({message: "account is verified, proceed to login", data: null});
    }
     const validateOtp = await bcrypt.compare(otp, user.verificationOtp);
    console.log({ validateOtp })
    if (!validateOtp) {
        return res.status(404).json({
            message: "invalid credential",
            data: null
        })
    }

    // verify the user
    user.isVerified = true;
    await user.save();
    return res.status(200).json({})

});
app.post("/login", async (req, res) => {
    const { email, password } = req.body; //sent from postma

    if (!email || !pin) {

        return res.status(400).json({
            message: "please fill all fields",
            data: null
        })
    }

    // check if user exist
    const user = await UserModel.findOne(email);
    if (!user) {
        return res.status(404).json({
            message: "user not found",
            data: null
        })
    }

    // validate password
    const validPin = await bcrypt.compare(pin, user.pin);
    if (!validPin) {
        return res.status(404).json({
            message: "invalid credential",
            data: null
        })
    }

app.listen(port, () => console.log("app is running on port" + (port)));
