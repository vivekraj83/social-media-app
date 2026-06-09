require("dotenv").config();

const express = require("express");
const session = require("express-session");

const connectDB =
require("./config/db");

const authRoutes =
require("./routes/auth");

const postRoutes =
require("./routes/post");

const profileRoutes =
require("./routes/profile");

const app = express();

connectDB();

app.set("view engine","ejs");

app.use(express.urlencoded({
    extended:true
}));

app.use(express.static("public"));

app.use(session({

    secret:
    process.env.SESSION_SECRET,

    resave:false,

    saveUninitialized:false

}));

app.use(authRoutes);
app.use(postRoutes);
app.use(profileRoutes);

const PORT =
process.env.PORT || 3000;

app.listen(PORT,()=>{

    console.log(
        `Server Running On Port ${PORT}`
    );

});