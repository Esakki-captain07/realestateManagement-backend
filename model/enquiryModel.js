import mongoose from "../dbConfig.js";

const enquirySchema = new mongoose.Schema({
    property: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Property", required: true
    },
    seller: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User", required: true
    },
    buyer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    name: {
        type: String,
        required: true
    },
    phone: {
        type: String,
        required: true
    },
    message: {
        type: String,
        required: true
    },
    isMailsent: {
        type: Boolean,
        default: false
    },
    status: {
        type: String,
        default: "pending"
    },
},
    { timestamps: true }
)
const enquiryModel = mongoose.model("Enquiry", enquirySchema)

export default enquiryModel
