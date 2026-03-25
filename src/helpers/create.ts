type Create = (args:string)=>string
const path = require("path")

const create:Create = (filename)=> path.join(path.resolve(),"src","views",`${filename}.ejs`)


export {create}