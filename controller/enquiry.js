import enquiryModel  from "../model/enquiryModel.js"
import propertyModel from "../model/propertiesModel.js"
import userModel     from "../model/userModel.js"
import { sendEnquiryMail } from "../controller/mail.js"

export const sendEnquiry = async (req, res) => {
    try {

        const { propertyId, name, phone, message } = req.body

        if (!propertyId || !name || !phone || !message) {
            return res.status(400).json({ success: false, message: "All fields are required" })
        }

        const property = await propertyModel
            .findById(propertyId)
            .populate("postedBy", "userName userEmail")

        if (!property) {
            return res.status(404).json({ success: false, message: "Property not found" })
        }

        let buyerId = null
        if (req.email) {
            const user = await userModel.findOne({ userEmail: req.email })
            buyerId = user?._id || null
        }

        await enquiryModel.create({
            property: propertyId,
            seller:   property.postedBy._id,
            buyer:    buyerId,
            name,
            phone,
            message,
            isMailsent: true
        })

        await sendEnquiryMail({
            to:              property.postedBy.userEmail,
            buyerName:       name,
            buyerPhone:      phone,
            buyerMessage:    message,
            propertyTitle:   property.title,
            propertyCity:    property.location?.city || "",
        })

        return res.status(200).json({ success: true, message: "Enquiry sent successfully" })

    } catch (error) {
        console.log(error)
        return res.status(500).json({ success: false, message: "Internal Server Error" })
    }
}

export const getMyEnquiries = async (req, res) => {
    try {

        const user = await userModel.findOne({ userEmail: req.email })

        const enquiries = await enquiryModel
            .find({ seller: user._id ,isMailsent: true})
            .populate("property", "title location price")
            .sort({ createdAt: -1 })

        return res.status(200).json({ success: true, enquiries })

    } catch (error) {
        console.log(error)
        return res.status(500).json({ success: false, message: "Internal Server Error" })
    }
}