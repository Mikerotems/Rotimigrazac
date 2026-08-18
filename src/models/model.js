
const mongoose = require("mongoose")

const UserSchema = new mongoose.Schema({
userName: {type: String},
email: {type: String},
pin: {type: Number},
isVerified: {type: Boolean, default: false},
verificationOtp: { type: String },
},{timestamps: true} )

const UserModel = mongoose.model("user", UserSchema);

module.exports = UserModel