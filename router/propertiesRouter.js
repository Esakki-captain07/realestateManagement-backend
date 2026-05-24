import { Router } from "express";
import propertiesController from "../controller/properties.js";
import { verify } from '../middleware/auth.js'
import fileUpload from "../middleware/fileUpload.js";

const router = Router()

router.post('/create_property', verify, fileUpload.array("images"), propertiesController.createProperty)
router.post('/get_all_properties', propertiesController.getAllProperties)
router.get("/view_properties/:id", propertiesController.viewProperty)
router.get("/my_listings", verify,propertiesController.myListings)
router.put("/update_property/:id",verify, propertiesController.updateProperty)
router.delete("/delete_property/:id", verify,propertiesController.deleteProperty)

export default router
