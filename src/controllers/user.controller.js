import { asyncHandler } from "../utils/ascyncHandler.js";
import {ApiError} from "../utils/ApiError.js"
import { User } from "../models/user.model.js";
import { uploadOnCloudinary } from "../utils/cloudinary.js";
import { ApiResponse } from "../utils/ApiResponse.js";

const generateAccessAndRefreshToken=async(userId)=>
{
    try {
        await User.findById(userId)
      const acessToken=  user.generateAccessToken()
      const refreshToken=  user.generateRefreshToken()


      user.refreshToken=refreshToken
    await  user.save({validateBeforeSave:false})

    return{accessToken,refreshToken}


    } catch (error) {
         throw new ApiError(500,"something went wrong while generating refresh and acess token")
    }
}


const registerUser=asyncHandler( async(req,res)=>{
    //get detail from frontend
    //validation --not empty
    //check if your  already exixts or not
    //check for images and avtar ---compulasry aahe mhanu 
    //upload them into cloudninary,avatar
    //create user object--create entry in db
   //remove password and refresh token feild from response
   //check for user creation
   // return res


 const {fullname,email,username,password} = req.body
   console.log("email:",email);

   if(fullname==="")
   {
    throw new ApiError(400,"fullname is required")
   }


 const existedUser= await User.findOne({
    $or:[{username},{email}]
   })

   if(existedUser){
    throw new ApiError(409,"username and email arleady exist")
   }

   console.log(req.files)


  const avatarLocalPath= req.files?.avatar[0]?.path;
 const coverImageLocalPath= req.files?.coverImage[0]?.path;


 if(!avatarLocalPath){
    throw new ApiError(400,"avatar file is required")
 }


const avatar=await uploadOnCloudinary(avatarLocalPath)
const coverImage=await uploadOnCloudinary(coverImageLocalPath)


if(!avatar){
    throw new ApiError(400,"Avatar file is required")
}


 const user=await User.create({
    fullname,
    avatar:avatar.url,
    coverImage :coverImage?.url || "",
    email,
    password,
    username:username.toLowerCase()



})


 const createdUser=await User.findById(user._id).select(
    "-password -refreshToken"
 )


 if(!createdUser){
    throw new ApiError (500,"Something went wrong while registering user")
 }


 return res.status(201).json(
    new ApiResponse(200,createdUser,"User registered Sucessfully")
 )





   

})




const loginUser=asyncHandler(async(req,res)=>{
 //req.body madhun data ghyayacha
//  username orr email
//find the user
//check password
// access and refresh token jr password correct asla tr
// send them into cookies
//respose sucessfully login zal

const {username,email,password}=req.body

if(!username ||!email){
    throw new ApiError(400,"username or email is required")
}

const user=await User.findOne({
    $or:[{username},{email}]
 })

 if(!user){
    throw new ApiError(404,"user dose not exixts")
 }

const isPasswordValid= await user.isPasswordCorrect(password)

if(!isPasswordValid){
    throw new ApiError(404,"Invalid user credentilas"
    )
}

const {acessToken,refreshToken}=await generateAccessAndRefreshToken(user._id)
const loggedInUser=await User.findById(user._id).
select("-password -refreshToken")


const options={
    httpOnly:true,
    secure:true
}

return res.
status(200).cookie("accessToken",accessToken,options).
cookie("refreshToken",refreshToken,options).json(
    new ApiResponse(200,
        {
           user:loggedInUser,acessToken,
           refreshToken
        },
        "User Logged In Sucessfully"
    )
)

})


const logOutUser=asyncHandler(async(req,res)=>{
    User.findByIdAndUpdate(
        req.user._id,
        {
            $set:{
                refreshToken:undefined
            }
        },{
            new:true
        }
    )
})





export{loginUser}
export {registerUser}
export{logOutUser}