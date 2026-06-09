const express = require("express");

const User = require("../models/User");
const Post = require("../models/Post");

const upload =
require("../config/multer");

const router =
express.Router();

/* Profile Page */

router.get(
"/profile/:username",
async(req,res)=>{

const user =
await User.findOne({

username:
req.params.username

});

const posts =
await Post.find({

username:
req.params.username

});

res.render(
"profile",
{
user,
posts,
currentUser:
req.session.user
}
);

});

/* Follow / Unfollow */

router.post(
"/follow/:username",
async(req,res)=>{

if(!req.session.user){

return res.redirect(
"/login"
);

}

const currentUser =
await User.findById(
req.session.user._id
);

const targetUser =
await User.findOne({

username:
req.params.username

});

if(

currentUser.following.includes(
targetUser.username
)

){

currentUser.following =
currentUser.following.filter(

u =>
u !==
targetUser.username

);

targetUser.followers =
targetUser.followers.filter(

u =>
u !==
currentUser.username

);

}
else{

currentUser.following.push(
targetUser.username
);

targetUser.followers.push(
currentUser.username
);

}

await currentUser.save();
await targetUser.save();

res.redirect(
"/profile/" +
targetUser.username
);

});

/* Upload Profile Picture */

router.post(
"/upload-profile",
upload.single(
"profileImage"
),
async(req,res)=>{

const user =
await User.findById(
req.session.user._id
);

user.profileImage =
"/uploads/" +
req.file.filename;

await user.save();

res.redirect(
"/profile/" +
user.username
);

});

/* Search Users */

router.get(
"/search",
async(req,res)=>{

const search =
req.query.username || "";

const users =
await User.find({

username:{

$regex:search,

$options:"i"

}

});

res.render(
"search",
{
users
}
);

});

module.exports = router;