import joi from "joi"


const registerValidate = joi.object({
    firstName:joi.string()
    .alphanum()
    .required(),
    email:joi.required(),
    password:joi.string()
    .min(5)
    .max(10),
})

export {registerValidate}