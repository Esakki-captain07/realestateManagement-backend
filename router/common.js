import { Router } from "express"
import common from "../controller/common.js"
import { verify } from "../middleware/auth.js"

const router = Router()

router.post("/create_contact",common.createContact)
router.post("/demo",common.demoData)

export default router