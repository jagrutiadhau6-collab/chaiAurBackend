import { Router } from "express";
import { loginUser, logOutUser, registerUser } from "../controllers/user.controller.js";
import express from "express"
import { upload } from "../middlewares/multer.middleware.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";

const router=express.Router();

router.route("/register").post(
    upload.fields([
     {
        name:"avatar",
        maxCount:1
     },
     {
        name:"coverImage",
        maxCoount:1
     }
    ]),
    registerUser)


router.route("/login").post(loginUser)

//sercured routes
router.route("/logout").post(verifyJWT,logOutUser)



export default router