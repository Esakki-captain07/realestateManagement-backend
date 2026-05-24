import mongoose from "../dbConfig.js";

const propertySchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    price: {
        type: Number,
        required: true,
    },
    location: {
        city: {
            type: String,
            required: true,
            trim: true,
        },

        state: {
            type: String,
            required: true,
            trim: true,
        },

        address: {
            type: String,
            trim: true,
        }
    },
    propertyType: {
        type: String,
        enum: ['apartment', 'house', 'land'],
        required: true,
    },
    propertyMethod: {
        type: String,
        enum: ['sale', 'rent'],
        required: true
    },
    postedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    facilities: {
        type: [String],
        default: [],
    },
    images: {
        type: [String],
        default: [],
    },
    isAvailable: {
        type: Boolean,
        default: true,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
    updatedAt: {
        type: Date,
        default: Date.now,
    },
}, {
    collection: 'properties',
    versionKey: false
})

propertySchema.index({ price: 1 })
propertySchema.index({ title: 1 })
propertySchema.index({ propertyType: 1, propertyMethod: 1 })
propertySchema.index({ 'location.city': 1 })
propertySchema.index({ 'location.state': 1 })

const propertyModel = mongoose.model('Property', propertySchema)

export default propertyModel