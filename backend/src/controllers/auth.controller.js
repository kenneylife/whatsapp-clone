// controllers/auth.controller.js

const bcrypt = require("bcryptjs");
const User = require("../models/User");
const generateToken = require("../utils/generateToken");

exports.register = async(req,res)=>{

    const {name,email,password}=req.body;

    const exists =
        await User.findOne({email});

    if(exists){
        return res.status(400).json({
            message:"User exists"
        });
    }

    const hashed =
        await bcrypt.hash(password,10);

    const user =
        await User.create({
            name,
            email,
            password:hashed
        });

    res.status(201).json({
        token:generateToken(user._id, res),
        user
    });

    res.status(200).json({test: 'route is working'})
};

exports.login = async(req,res)=>{

    const {email,password}=req.body;

    const user =
        await User.findOne({email});

    if(!user){
        return res.status(400).json({
            message:"user not found"
        });
    }

    const match =
        await bcrypt.compare(
            password,
            user.password
        );

    if(!match){
        return res.status(400).json({
            message:"wrong password"
        });
    }
    generateToken(user._id, res)
    res.json({
        user
    });
};

exports.logout = async (req, res) => {
    res.cookie("jwt", "", {
        httpOnly: true,
        expires: new Date(0)
    })

    res.status(200).json({
        status: "success",
        message: "Logged out sucessfully"
    })
}