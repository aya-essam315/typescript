
import bcrypt from "bcryptjs"
export const hashData = async(data:string, salt:number= parseInt(process.env.SALT as string) || 10):Promise<string>=>{
    const hashed = await bcrypt.hash(data, salt)

    return hashed

}