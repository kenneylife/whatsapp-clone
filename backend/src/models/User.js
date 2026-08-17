// models/User.js

const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
{
    email: { type: String, required: true },
    username: { type: String, required: true },
    password: {type: String, required: true},
    about: {type: String, required: true},
    img: {type: String},
    friends: [{type: mongoose.Schema.Types.ObjectId, ref: 'User'}],
    lastSeen: {type: Date, default: Date.now},
    online: {type: Boolean, default: true}
},
{
    timestamps:true
});

module.exports = mongoose.model("User", userSchema);