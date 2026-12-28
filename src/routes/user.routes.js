import { Router } from "express";
import { registerUser } from "../controllers/user.controller.js";
import express from "express"
import { upload } from "../middlewares/multer.middleware.js";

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



export default router