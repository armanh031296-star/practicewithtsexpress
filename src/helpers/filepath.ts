import path  from "path"
const filepath = (...args:string[])=> path.join(path.resolve(),...args)

export {filepath}