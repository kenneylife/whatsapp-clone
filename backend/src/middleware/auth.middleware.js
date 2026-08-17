// middleware/auth.middleware.js

const jwt = require("jsonwebtoken");
const User = require("../models/User");

module.exports = async(req,res,next)=>{
    try{

        const token =
            req.cookies.jwt;

        if(!token){
            return res.status(401).json({
                message:"Unauthorized"
            });
        }

        const decoded =
            jwt.verify(
                token,
                process.env.JWT_SECRET
            );

        req.user =
            await User.findById(decoded.userId);

        next();

    }catch(err){
        res.status(401).json({
            message:"Invalid Token"
        });
    }
};