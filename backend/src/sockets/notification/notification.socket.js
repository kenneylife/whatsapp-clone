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
    });

    socket.on("notification", (payload = {}) => {
        const { recipient, sender, title, message, type, metadata } = payload;

        if (!recipient) return;

        const notification = {
            id: payload.id || `${Date.now()}-${Math.random().toString(16).slice(2)}`,
            sender: sender || null,
            title: title || "New notification",
            message: message || "You have a new notification",
            type: type || "info",
            metadata: metadata || {},
            createdAt: new Date()
        };

        io.to(String(recipient)).emit("new-notification", notification);
        socket.emit("notification-sent", notification);
    });

    socket.on("mark-notification-read", (payload = {}) => {
        const { recipient, notificationId } = payload;

        if (!recipient || !notificationId) return;

        io.to(String(recipient)).emit("notification-read", {
            notificationId,
            readAt: new Date(),
            readBy: getUserId() || recipient
        });
    });

    socket.on("disconnect", () => {
        console.log(`User disconnected from notification socket: ${socket.id}`);
    });
};
