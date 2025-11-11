import express from "express"
import { globalError } from "./utils/response/error.response"
import authController from "./modules/auth/auth.controller"
import { connectDB } from "./db/db.connection"
 const bootstrap = (app:express.Application)=>{
    app.use(express.json())
    connectDB()

     app.use("/auth", authController)
    app.use(globalError)
   

    app.get('/', (req, res) => res.send('Hello World!'))
 }


 export default bootstrap