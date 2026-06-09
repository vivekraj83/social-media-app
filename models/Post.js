const mongoose = require("mongoose");

const PostSchema =
new mongoose.Schema({

    username: String,

    content: String,

    likes: [String],

    createdAt: {

        type: Date,

        default: Date.now

    }

});

module.exports =
mongoose.model(
    "Post",
    PostSchema
);