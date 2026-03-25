import { NextFunction ,Response,Request} from "express"
import { Locals } from "./checkEmail"
type getElementById = (value:keyof Locals)=> (req:Request,res:Response<any,Locals>,next:NextFunction)=> Promise<void>

const getElementById :getElementById= (value)=>{

return async(req,res,next)=>{

    const data = res.locals[value] as Locals["todos"]
    const id = +req.params.id

    const elm = data.find(i=>i.postID === id)

    if(elm){
        res.locals.elm = elm
        next()
        return
    }

    res.status(500).json({message:"elm with this id not found"})

}

}

export {getElementById}