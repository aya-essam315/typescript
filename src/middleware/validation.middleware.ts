import {  ObjectSchema } from "joi";
import { asyncHandler } from "../utils/response/error.response";
import { NextFunction, Request, Response } from "express";
/**
 * schema is will be send as this format : 
 * {
 * body: joi.object(),
 * params: joi.object(),
 * query: joi.object()
 * }
 * 
 * so we user record to define its data type
 * 
 * @param schema 
 * @returns 
 */
export const validateSchema = (schema: Record<string, ObjectSchema>)=>{
    return asyncHandler(async(req:Request, res:Response, next:NextFunction):Promise<Response|NextFunction>=>{
        let errors = []

        for (const key of Object.keys(schema)) {

           const validateResult = schema[key].validate(req[key as keyof Request])

         if(validateResult.error){
            errors.push({key, details:validateResult.error})
         }

            
        }

        if(errors.length){
            return res.status(400).json({message:"ve", errors})
        }


        return next() as unknown as NextFunction
    })
}