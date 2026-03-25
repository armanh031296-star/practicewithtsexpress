import express from "express"
import { Response,Request,NextFunction } from "express"
type user = {
    email :string,
    password:string,
    firstName:string,
    id:number
}

type Locals = {
    users:user[],
    authuser:user
    
}
const validatorforlog= async(req:Request,res:Response<any,Locals>,next:NextFunction)=>{
    console.log("validatorforlog")
const {users} = res.locals

const authuser = users.find((u)=>{
    return u.email === req.body.email && u.password === req.body.password
})
if(authuser){
    res.locals.authuser = authuser
    next()
    return
}
res.status(404).json({message:"person with this data not founded"})


}


export {validatorforlog}