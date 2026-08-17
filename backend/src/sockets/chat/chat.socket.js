const Message = require("../../models/Message");

module.exports = (io, socket) => {
    const getUserId = () => {
        if (socket.user && (socket.user._id || socket.user.id)) {
            return String(socket.user._id || socket.user.id);
        }

        if (socket.handshake && socket.handshake.auth && socket.handshake.auth.userId) {
            return String(socket.handshake.auth.userId);
        }

        return null;
    };

    socket.on("join", (userId) => {
        if (!userId) return;

        socket.join(String(userId));
        console.log(`User ${userId} joined their socket room`);
    });

    socket.on("join-conversation", (conversationId) => {
        if (!conversationId) return;

        socket.join(String(conversationId));
        console.log(`Socket joined conversation room: ${conversationId}`);
    });

    socket.on("private-message", async (data = {}) => {
        try {
            const senderId = data.sender || getUserId();
            const receiverId = data.receiver;
            const messageText = data.message || data.content;

            if (!senderId || !receiverId || !messageText) {
                return socket.emit("message-error", {
                    message: "Missing sender, receiver, or message text"
                });
            }

            const savedMessage = await Message.create({
                sender: senderId,
                receiver: receiverId,
                message: messageText,
                read: false,
                timestamp: new Date()
            });

            const roomId = data.conversationId || [String(senderId), String(receiverId)].sort().join("_");
            const messagePayload = {
                ...savedMessage.toObject(),
                conversationId: roomId,
                sender: senderId,
                receiver: receiverId,
                message: messageText,
                createdAt: savedMessage.createdAt || new Date()
            };

            io.to(String(receiverId)).emit("new-message", messagePayload);
            io.to(roomId).emit("conversation-message", messagePayload);
            socket.emit("message-sent", messagePayload);
        } catch (error) {
            console.error("Message send error:", error);
            socket.emit("message-error", {
                message: "Failed to send message"
            });
        }
    });

    socket.on("mark-message-read", async ({ messageId, senderId, receiverId } = {}) => {
        try {
            if (!messageId) return;

            const updated = await Message.findByIdAndUpdate(
                messageId,
                { read: true },
                { new: true }
            );

            if (!updated) return;

            io.to(String(senderId || updated.sender)).emit("message-read", {
                messageId: updated._id,
                readBy: receiverId || getUserId(),
                readAt: new Date()
            });
        } catch (error) {
            console.error("Mark message read error:", error);
        }
    });

    socket.on("disconnect", () => {
        console.log(`User disconnected from chat socket: ${socket.id}`);
    });
};