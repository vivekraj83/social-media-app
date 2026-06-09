const express = require("express");
const bcrypt = require("bcryptjs");
const User = require("../models/User");

const router = express.Router();

/* ==========================
   Register Page
========================== */

router.get("/register", (req, res) => {

    res.render("register");

});

/* ==========================
   Register User
========================== */

router.post("/register", async (req, res) => {

    try {

        const { username, email, password } = req.body;

        const existingUser =
            await User.findOne({
                email: email
            });

        if (existingUser) {

            return res.send(
                "User already exists"
            );

        }

        const hashedPassword =
            await bcrypt.hash(
                password,
                10
            );

        await User.create({

            username,
            email,
            password: hashedPassword,

            profileImage:
                "https://cdn-icons-png.flaticon.com/512/149/149071.png",

            followers: [],
            following: []

        });

        res.redirect("/login");

    }
    catch (error) {

        console.log(error);

        res.send(
            "Registration Failed"
        );

    }

});

/* ==========================
   Login Page
========================== */

router.get("/login", (req, res) => {

    res.render("login");

});

/* ==========================
   Login User
========================== */

router.post("/login", async (req, res) => {

    try {

        const user =
            await User.findOne({

                email:
                    req.body.email

            });

        if (!user) {

            return res.send(
                "User Not Found"
            );

        }

        const match =
            await bcrypt.compare(

                req.body.password,

                user.password

            );

        if (!match) {

            return res.send(
                "Invalid Password"
            );

        }

        req.session.user = {

            _id: user._id,

            username:
                user.username,

            email:
                user.email,

            profileImage:
                user.profileImage

        };

        res.redirect("/");

    }
    catch (error) {

        console.log(error);

        res.send(
            "Login Failed"
        );

    }

});

/* ==========================
   Forgot Password Page
========================== */

router.get(
    "/forgot-password",
    (req, res) => {

        res.render(
            "forgot-password"
        );

    }
);

/* ==========================
   Reset Password
========================== */

router.post(
    "/forgot-password",
    async (req, res) => {

        try {

            const user =
                await User.findOne({

                    email:
                        req.body.email

                });

            if (!user) {

                return res.send(
                    "User Not Found"
                );

            }

            const hashedPassword =
                await bcrypt.hash(

                    req.body.password,

                    10

                );

            user.password =
                hashedPassword;

            await user.save();

            res.send(
                "Password Reset Successfully. <br><a href='/login'>Login</a>"
            );

        }
        catch (error) {

            console.log(error);

            res.send(
                "Password Reset Failed"
            );

        }

    }
);

/* ==========================
   Logout
========================== */

router.get("/logout", (req, res) => {

    req.session.destroy(() => {

        res.redirect("/login");

    });

});

/* ==========================
   User Profile Redirect
========================== */

router.get(
    "/my-profile",
    (req, res) => {

        if (!req.session.user) {

            return res.redirect(
                "/login"
            );

        }

        res.redirect(

            "/profile/" +

            req.session.user.username

        );

    }
);

module.exports = router;