import express from "express"
import { sendEnquiry, getMyEnquiries } from "../controller/enquiry.js"
import { verify } from "../middleware/auth.js"

const router = express.Router()

router.post("/send",verify, sendEnquiry)        
router.get("/my_enquiries",  verify, getMyEnquiries) 

export default router