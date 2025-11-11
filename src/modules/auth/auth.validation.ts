
import joi from "joi"


export const signup = {
    body: joi.object().keys({
        username: joi.string().required(),
        email: joi.string().required(),
        password: joi.string().required(),
        cpassword: joi.ref("password")
    })
}