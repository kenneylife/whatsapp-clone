module.exports = (io, socket) => {
    socket.on("typing:start", ({ senderId, receiverId } = {}) => {
        if (!senderId || !receiverId) return;

        io.to(String(receiverId)).emit("typing:start", {
            senderId: String(senderId),
            receiverId: String(receiverId),
            typing: true
        });
    });

    socket.on("typing:stop", ({ senderId, receiverId } = {}) => {
        if (!senderId || !receiverId) return;

        io.to(String(receiverId)).emit("typing:stop", {
            senderId: String(senderId),
            receiverId: String(receiverId),
            typing: false
        });
    });

    socket.on("typing", ({ senderId, receiverId, isTyping } = {}) => {
        if (!senderId || !receiverId) return;

        io.to(String(receiverId)).emit("typing", {
            senderId: String(senderId),
            receiverId: String(receiverId),
            isTyping: Boolean(isTyping)
        });
    });

    socket.on("disconnect", () => {
        console.log(`User disconnected from typing socket: ${socket.id}`);
    });
};
