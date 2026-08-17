const registerChatSocket = require('./chat/chat.socket');

const registerNotificationSocket = require('./notification/notification.socket')

const registerPresenceSocket = require('./presence/presence.socket')

const registerTypingSocket = require('./typing/typing.socket')

module.exports = (io) => {
    io.on("connection", (socket) => {
        console.log('connected', socket.id)

        registerChatSocket(io, socket)

        registerNotificationSocket(io, socket)

        registerPresenceSocket(io, socket)

        registerTypingSocket(io, socket)
    })

}