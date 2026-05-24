import mongoose from '../dbConfig.js'

const userSchema = new mongoose.Schema({
    userName: {
        type: String,
        required: true,
    },
    userEmail: {
        type: String,
        required: true,
        unique: true,
    },
    userPassword: {
        type: String,
        required: true,
    },
    userPhone: {
        type: Number,
    },
    companyName: {
        type: String
    },
    verificationStatus: {
        type: String,
        enum: ['Pending', 'Approved', 'Rejected']
    },
    panNo:{
        type: String,
    },
    profileImg: {
        type: String,
        default: ''
    },
    isSeller:{
        type: Boolean,
        default: false,
    },
    isVerified: {
        type: Boolean,
        default: false,
    },
    isActive: {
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
    role: {
        type: String,
        enum: ['user', 'admin'],
        default: 'user',
    }
}, {
    collection: 'users',
    versionKey: false
})


userSchema.index({ userEmail: 1 })
userSchema.index({ userPhone: 1 })
userSchema.index({ role: 1 })


const userModel = mongoose.model('User', userSchema)

export default userModel



