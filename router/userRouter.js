import { Router } from "express"
import userController from "../controller/user.js"
import { verify } from "../middleware/auth.js"

const router = Router()

router.post("/create", userController.createUser)
router.post("/login", userController.loginUser)

router.post("/update_user", verify, userController.updateUserToSeller)
router.get("/user_data", verify, userController.getUserData)
router.get("/all", verify, userController.getAllUsers)

router.get("/stats", verify, userController.getAdminStats)
router.get("/properties/recent", verify, userController.getRecentProperties)
router.get("/sellers/pending", verify, userController.getPendingSellers)
router.patch("/properties/:id/approve", verify, userController.approveProperty)
router.patch("/properties/:id/reject", verify, userController.rejectProperty)
router.patch("/sellers/:id/approve", verify, userController.approveSeller)
router.patch("/sellers/:id/reject", verify, userController.rejectSeller)

export default router