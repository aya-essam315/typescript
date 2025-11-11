import { NextFunction, Request, Response } from "express"
import { asyncHandler } from "../../utils/response/error.response"
import { IUser, UserModel } from "../../db/models/user.model"
import { DatabaseRebo } from "../../db/models/db.service"
import { hashData } from "../../utils/security/crypt"

class AuthenticationService {

      private model = new DatabaseRebo<IUser>(UserModel)

    constructor(){}

  

    signup = asyncHandler(async(req:Request, res:Response, next:NextFunction)=>{
       const {username, email, password}:{username:string, email:string, password:string} = req.body

       const user = await this.model.findOne({filter:{email}})
       if(user){
        console.log(user);
        
        throw new Error("user exists")
       }
       const hashedPassword = await hashData(password)
       const newUser = await this.model.create({username, email, password:hashedPassword})


       return res.json({message:"done", newUser})
       
    })
}


export default new AuthenticationService //taking one instance