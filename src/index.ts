import { config } from 'dotenv'
import path from "node:path"
config({path:path.resolve("./config/.env.dev")})
import  express from 'express'
import bootstrap from './app.controller'
const app:express.Application = express()
const port:string|number = process.env.PORT || 5000

bootstrap(app)

app.listen(port, () => console.log(`Example app listening on port ${port}!`))