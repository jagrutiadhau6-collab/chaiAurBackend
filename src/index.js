// require('dotenv').config({path:'./env'})

import dotenv from "dotenv"
import connectDB from "./db/index.js";
import { app } from "./app.js";

dotenv.config({
    path:'./env'
})

connectDB() // ascychronus jeha retur hote teha promise pn return karte
.then(()=>{
    app.listen(process.env.PORT ||8000,()=>{
        console.log(`server is running at port ${process.env.PORT}`)
    })

})   .catch((err)=>{
   console.log("MONGO DB CONNECTION FAILED ",err)
    })





















// import express from "express"
// const app=express()


// (async()=>{
//     try{
//    await mongoose.connect(`${process.env.MONGODB_URL}/${DB_NAME}`)
//    app.on("error",()=>{
//     console.log("ERROR",EvalError)
//     throw error
//    })
//    app.listen(process.env.PORT,()=>{
//     console.log(`Appis listening on port ${process.env.PORT}`)
//    })
//     }
//     catch(error){
//         console.log("ERROR",error)
//         throw error
//     }
// })()