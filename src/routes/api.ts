import express from "express"
import {Request,Response,NextFunction} from "express"
import { create, filepath } from "../helpers"
import { readDb } from "../middleware"
import { Locals } from "../middleware/checkEmail"

const apiRouter = express.Router()

apiRouter.get("/users",readDb(`users`,filepath("db","users.json")),async(req:Request,res:Response,next:NextFunction)=>{
   const {users} = res.locals
   res.status(200).render(create("users"),{
    title:"Users page",
    users:users
   })
})

apiRouter.get("/register",async(req:Request,res:Response,next:NextFunction)=>{
   res.status(200).render(create("register"),{title:"Register page"})

})


apiRouter.get("/login",async(req:Request,res:Response,next:NextFunction)=>{

   res.status(200).render(create("login"),{
      title:"Login page"
   })
})

apiRouter.get("/profile",readDb("authuser",filepath("db","auth.json")),readDb("todos",filepath("db","todos.json")),async(req:Request,res:Response<any,Locals>,next:NextFunction)=>{

   const {authuser,todos}=res.locals

   const userTodos = todos.filter(t => t.userID === authuser[0].id)

   res.status(200).render(create("profile"),{
      title:"Profile page",
      user:authuser[0],
      todos:userTodos
   })
   
})

export {apiRouter}