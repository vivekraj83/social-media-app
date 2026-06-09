const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({

    username: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true
    },

    password: {
        type: String,
        required: true
    },

    profileImage: {
        type: String,
        default: "/uploads/default.png"
    },

    followers: [String],

    following: [String]

});

module.exports =
mongoose.model(
    "User",
    UserSchema
);