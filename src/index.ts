import { NextFunction,Request,Response } from "express"
import express from "express"
import dotenv from "dotenv"
dotenv.config()
import {create} from "./helpers"
import { apiRouter } from "./routes/api"
import { authRouter } from "./routes/auth"
import path from "path"


const app = express()
const port = process.env.PORT || 5001

app.set("view engine","ejs")
app.use(express.urlencoded())
app.use(express.json())
app.use(express.static(path.join(path.resolve(),"src","pages")))



app.get("/",async(req:Request,res:Response,next:NextFunction)=>{

    res.status(200).render(create("home"),{title:"Home page"})

})

app.use("/api",apiRouter)

app.use("/auth",authRouter)

app.listen(port , (err?:NodeJS.ErrnoException)=> err ? console.log(err): console.log(`server run on ${port}`))