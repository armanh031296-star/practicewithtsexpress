import express from "express"
import { Request,Response,NextFunction } from "express";
import { checkEmail, readDb ,validatorforreg,validatorforlog} from "../middleware";
import { filepath } from "../helpers";
import fs from "fs/promises"
import { apiRouter } from "./api";
import { Locals } from "../middleware/checkEmail";
import { getElementById } from "../middleware/getElementbyid";

const authRouter = express.Router()

authRouter.post("/register",readDb("users",filepath("db","users.json")),checkEmail,validatorforreg,async(req:Request,res:Response,next:NextFunction)=>{
    const {users} =res.locals
    const newUser = {
       ... res.locals.body,
       id:new Date().getTime()
    }

    users.push(newUser)

    try{
        await fs.writeFile(filepath("db","users.json"),JSON.stringify(users))
        res.status(200).redirect("/api/login")
    }
    catch(err){
        res.status(500).json(err)
    }

})

authRouter.post("/login",readDb("users",filepath("db","users.json")),validatorforlog,async(req:Request,res:Response,next:NextFunction)=>{
    try{
        const {authuser} = res.locals
        await fs.writeFile(filepath("db","auth.json"),JSON.stringify([authuser]))
        res.status(200).redirect("/api/profile")
    }
    catch(err){
        res.status(500).json(err)
    }

})

authRouter.post("/todos",readDb("todos",filepath("db","todos.json")),async(req:Request,res:Response,next:NextFunction)=>{
    const {todos}=res.locals
    const newTodo={
        ...req.body,
        postID: +req.body.postID,
        userID: + req.body.userID
    }
    todos.push(newTodo)
    try{
        await fs.writeFile(filepath("db","todos.json"),JSON.stringify(todos))

        res.status(200).redirect("/api/profile")
    }
    catch(err){
        res.status(500).json(err)
    }
})

authRouter.delete("/todos/:id",readDb("todos",filepath("db","todos.json")),async(req:Request,res:Response<any,Locals>,next:NextFunction)=>{
    try{
        const {todos}=res.locals
        const newTodos = todos.filter(t=>t.postID !== +req.params.id)

        await fs.writeFile(filepath("db","todos.json"),JSON.stringify(newTodos))
        res.status(200).json({message:"post deleted"})
    }
    catch(err){
        res.status(500).json(err)
    }
})

authRouter.put("/todos/:id",readDb("todos",filepath("db","todos.json")),getElementById("todos"),async(req:Request,res:Response<any,Locals>,next:NextFunction)=>{
   
    const {todos,elm}= res.locals
    console.log(req.body,22)
    const newTodo = {
        ...elm,
        ...req.body
    }
   
    todos.forEach((elm,ind,arr)=>{
        if(elm.postID ===newTodo.postID){
            arr[ind]= newTodo
        }
    })
    

    try{
       await fs.writeFile(filepath("db","todos.json"),JSON.stringify(todos))
       res.status(200).json({message:"todo is update"})
    }
    catch(err){
        res.status(500).json(err)
    }

})

authRouter.delete("/logout/:id",async(req:Request,res:Response,next:NextFunction)=>{
    
    try{
        await fs.writeFile(filepath("db","auth.json"),JSON.stringify([]))
        res.status(200).json({true : "ok"})
    }
    catch(err){
        res.status(500).json(err)
    }

})

export {authRouter}