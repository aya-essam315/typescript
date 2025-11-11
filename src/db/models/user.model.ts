import { model, Schema } from "mongoose";

enum Roles {
    admin="admin",
    user="user"
}
export interface IUser {
    _id?:string,
    fname:string,
    lname: string,
    username?:string,
    email: string,
    password: string,
    role:Roles,
    confirmEmail:boolean,
    createdAt:Date,
    updatededAt:Date,

}


const userSchema = new Schema<IUser>({
    fname:{type:String, maxlength:50, minlength:2},
    lname: {type:String, maxlength:50, minlength:2},
    // username:{type:String,},
    email: {type:String, minlength:2},
    password: {type:String},
    role:{type:String, enum:Roles, default:Roles.user},
    confirmEmail:{type:Boolean, default:false},
    createdAt:Date, 
    updatededAt:Date,

},{timestamps:true, toObject:{virtuals:true}, toJSON:{virtuals:true}})

userSchema.virtual('username').
  get(function() { return `${this.fname} ${this.lname}`; }).
  set(function(v) {
    console.log(v);
    
    // `v` is the value being set, so use the value to set
    // `firstName` and `lastName`.
    this.fname = v.split(" ")[0];
    this.lname = v.split(" ")[1];
    // this.set({ fname, lname });
  });
export const UserModel = model<IUser>("User", userSchema)

