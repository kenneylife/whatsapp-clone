// routes/chat.routes.js

const router =
require("express").Router();

const auth =
require("../middleware/auth.middleware");

const chatController =
require("../controllers/chat.controller");

router.get(
    "/messages/:receiverId",
    auth,
    chatController.getMessages
);

module.exports = router;