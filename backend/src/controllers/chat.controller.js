// controllers/chat.controller.js

const Message =
require("../models/Message");

exports.getMessages = async(req,res)=>{

    const {receiverId} = req.params;
    
    const messages =
        await Message.find({
            $or:[
                {
                    sender:req.user._id,
                    receiver:receiverId
                },
                {
                    sender:receiverId,
                    receiver:req.user._id
                }
            ]
        });

    res.json(messages);
};