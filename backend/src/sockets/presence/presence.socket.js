const User = require("../../models/User");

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

    socket.on("presence:online", async (payload = {}) => {
        const userId = payload.userId || getUserId();

        if (!userId) return;

        socket.join(String(userId));

        try {
            await User.findByIdAndUpdate(userId, {
                online: true,
                lastSeen: new Date()
            });
        } catch (error) {
            console.error("Presence online update failed:", error);
        }

        io.emit("user-online", {
            userId,
            online: true,
            lastSeen: new Date()
        });
    });

    socket.on("presence:offline", async (payload = {}) => {
        const userId = payload.userId || getUserId();

        if (!userId) return;

        try {
            await User.findByIdAndUpdate(userId, {
                online: false,
                lastSeen: new Date()
            });
        } catch (error) {
            console.error("Presence offline update failed:", error);
        }

        io.emit("user-offline", {
            userId,
            online: false,
            lastSeen: new Date()
        });
    });

    socket.on("disconnect", async () => {
        const userId = getUserId();

        if (!userId) {
            console.log(`Socket disconnected without a user id: ${socket.id}`);
            return;
        }

        try {
            await User.findByIdAndUpdate(userId, {
                online: false,
                lastSeen: new Date()
            });
        } catch (error) {
            console.error("Presence disconnect update failed:", error);
        }

        io.emit("user-offline", {
            userId,
            online: false,
            lastSeen: new Date()
        });
    });
};
