import { Request,Response,NextFunction } from "express"

import { registerValidate } from "../schema"
const validatorforreg = async(req:Request,res:Response,next:NextFunction)=>{
    console.log("validatorforreg")
   try{
    const body = await registerValidate.validateAsync(req.body)
    res.locals.body = body
    next()
   }
   catch(err){
    res.status(500).json(err)
   }
}

export {validatorforreg}