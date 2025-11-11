import { FilterQuery, Model, PopulateOption, PopulateOptions } from "mongoose";

import { IUser } from "./user.model";



export class DatabaseRebo<TDocument> {
    constructor(private model : Model<TDocument>){}


    async create(data: Partial<TDocument>):Promise<TDocument>{
      const document =  await this.model.create(data)

      return document
    }


    async findOne({
      filter,
      populate
    }:{
      filter?:FilterQuery<TDocument>,
      populate?:(string | PopulateOptions)[]
      // populate?: PopulateOptions
    }):Promise<TDocument | null>{
      const doc = await this.model.findOne(filter || {}).populate(populate || [])

      if(!doc){
        return null
      }

      return doc
    }

}