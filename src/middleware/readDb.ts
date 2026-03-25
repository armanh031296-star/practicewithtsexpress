
import { Request,Response,NextFunction } from "express"
import fs from "fs/promises"

type readDb = (value:string,filepath:string) => (req:Request,res:Response,next:NextFunction)=>Promise<void>

const readDb: readDb = (value,filepath)=>{
    return async(req,res,next)=>{
        console.log("readDb")
   
        try{

            const data = JSON.parse(await fs.readFile(filepath,"utf-8"))
            res.locals[value] = data

            next()


        }catch(err){
            res.status(500).json(err)
        }

}
}

export {readDb}