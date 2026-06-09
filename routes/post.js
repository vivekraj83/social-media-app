const express = require("express");
const router = express.Router();

const Post = require("../models/Post");
const Comment = require("../models/Comment");

/* ==========================
   Authentication Middleware
========================== */

function isLoggedIn(req, res, next) {

    if (!req.session.user) {

        return res.redirect("/login");

    }

    next();

}

/* ==========================
   Home Feed
========================== */

router.get("/", async (req, res) => {

    try {

        const posts = await Post.find()
            .sort({ createdAt: -1 });

        const comments = await Comment.find()
            .sort({ createdAt: -1 });

        res.render("home", {

            posts,
            comments,
            user: req.session.user

        });

    }
    catch (error) {

        console.log(error);

        res.send("Error Loading Feed");

    }

});

/* ==========================
   Create Post
========================== */

router.post(
    "/create-post",
    isLoggedIn,
    async (req, res) => {

        try {

            await Post.create({

                username:
                    req.session.user.username,

                content:
                    req.body.content,

                likes: []

            });

            res.redirect("/");

        }
        catch (error) {

            console.log(error);

            res.send("Unable To Create Post");

        }

    }
);

/* ==========================
   Like / Unlike Post
========================== */

router.post(
    "/like/:id",
    isLoggedIn,
    async (req, res) => {

        try {

            const post =
                await Post.findById(
                    req.params.id
                );

            if (!post) {

                return res.send(
                    "Post Not Found"
                );

            }

            if (
                post.likes.includes(
                    req.session.user.username
                )
            ) {

                post.likes =
                    post.likes.filter(

                        user =>
                            user !==
                            req.session.user.username

                    );

            }
            else {

                post.likes.push(
                    req.session.user.username
                );

            }

            await post.save();

            res.redirect("/");

        }
        catch (error) {

            console.log(error);

            res.send(
                "Unable To Like Post"
            );

        }

    }
);

/* ==========================
   Add Comment
========================== */

router.post(
    "/comment/:id",
    isLoggedIn,
    async (req, res) => {

        try {

            await Comment.create({

                postId:
                    req.params.id,

                username:
                    req.session.user.username,

                comment:
                    req.body.comment

            });

            res.redirect("/");

        }
        catch (error) {

            console.log(error);

            res.send(
                "Unable To Add Comment"
            );

        }

    }
);

/* ==========================
   Edit Post Page
========================== */

router.get(
    "/edit/:id",
    isLoggedIn,
    async (req, res) => {

        try {

            const post =
                await Post.findById(
                    req.params.id
                );

            if (!post) {

                return res.send(
                    "Post Not Found"
                );

            }

            if (
                post.username !==
                req.session.user.username
            ) {

                return res.send(
                    "Unauthorized"
                );

            }

            res.render(
                "edit-post",
                {
                    post
                }
            );

        }
        catch (error) {

            console.log(error);

            res.send(
                "Unable To Load Post"
            );

        }

    }
);

/* ==========================
   Update Post
========================== */

router.post(
    "/edit/:id",
    isLoggedIn,
    async (req, res) => {

        try {

            const post =
                await Post.findById(
                    req.params.id
                );

            if (!post) {

                return res.send(
                    "Post Not Found"
                );

            }

            if (
                post.username !==
                req.session.user.username
            ) {

                return res.send(
                    "Unauthorized"
                );

            }

            post.content =
                req.body.content;

            await post.save();

            res.redirect("/");

        }
        catch (error) {

            console.log(error);

            res.send(
                "Unable To Update Post"
            );

        }

    }
);

/* ==========================
   Delete Post
========================== */

router.post(
    "/delete/:id",
    isLoggedIn,
    async (req, res) => {

        try {

            const post =
                await Post.findById(
                    req.params.id
                );

            if (!post) {

                return res.send(
                    "Post Not Found"
                );

            }

            if (
                post.username ===
                req.session.user.username
            ) {

                await Post.findByIdAndDelete(
                    req.params.id
                );

                await Comment.deleteMany({

                    postId:
                        req.params.id

                });

            }

            res.redirect("/");

        }
        catch (error) {

            console.log(error);

            res.send(
                "Unable To Delete Post"
            );

        }

    }
);

/* ==========================
   View Single Post
========================== */

router.get(
    "/post/:id",
    async (req, res) => {

        try {

            const post =
                await Post.findById(
                    req.params.id
                );

            if (!post) {

                return res.send(
                    "Post Not Found"
                );

            }

            const comments =
                await Comment.find({

                    postId:
                        req.params.id

                });

            res.render(
                "post",
                {
                    post,
                    comments,
                    user:
                        req.session.user
                }
            );

        }
        catch (error) {

            console.log(error);

            res.send(
                "Unable To Load Post"
            );

        }

    }
);

module.exports = router;