
import { Router } from "express";
import authServices from "./auth.services";
import * as validators from "./auth.validation"
import { validateSchema } from "../../middleware/validation.middleware";
const router:Router = Router()

router.post("/signup", validateSchema(validators.signup),authServices.signup)

export default router 