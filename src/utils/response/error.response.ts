export interface IError{
    message:string,
    cause:number
}
import { NextFunction, Request, Response } from "express"
export const asyncHandler = (fn:Function)=>{
    return async( req:Request,res:Response,next:NextFunction)=>{
       await fn(req,res,next).catch((error:Error)=>{
        error.cause=500
        return next(error)
       })
    }
}


export const globalError = (error:IError, req:Request, res:Response, next:NextFunction)=>{
    return res.status(error.cause || 500).json({
        success:false,
        message:error.message,

    })
}