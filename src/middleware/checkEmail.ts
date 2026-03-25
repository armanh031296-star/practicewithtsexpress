import { Request,Response,NextFunction } from "express";

type user = {
    email :string,
    password:string,
    firstName:string,
    id:number
}
type todos = {
    "title":string,
    "postID":number,
    "userID":number,
    "created":string,
    "updated"?:string
}
export type Locals = {
    users:user[],
    todos:todos[],
    authuser:user[],
    elm:user|todos
}

const checkEmail = async(req:Request,res:Response<any,Locals>,next:NextFunction)=>{
   const{users} = res.locals
   console.log("checkemail")

      if(users.some(u=>u.email === req.body.email)){
        res.status(404).json({message:"Person with this Email already been"})
        return

      }
      next()
}


export{checkEmail}