// app.js

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const cookieParser = require("cookie-parser");


const app = express();

app.use(cookieParser());
app.use(express.json());
app.use(cors());
app.use(helmet());
app.get('/login', ()=> {
    console.log('first')
})
app.use(
    "/api/auth",
    require("./routes/auth.routes")
);

app.use(
    "/api/chat",
    require("./routes/chat.routes")
);

module.exports = app;