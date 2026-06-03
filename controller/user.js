import userModel from "../model/userModel.js";
import { hashPassword, decodePassword, createToken } from "../middleware/common.js";
import propertyModel from "../model/propertiesModel.js";
import { sendSellerApprovedMail, sendSellerRejectedMail } from "./mail.js"

const createUser = async (req, res) => {
    try {
        const { userName, userEmail, userPassword, userPhone, profileImg, isSeller } = req.body
        const newUser = new userModel({ userName, userEmail, userPassword, userPhone, profileImg, isSeller })

        if (!userName || !userEmail || !userPassword) {
            return res.status(400).send({
                message: "Data Required"
            })
        }

        const hidePassward = await hashPassword(userPassword)
        console.log(hidePassward, hidePassward)
        const createUser = await userModel.create({
            userName,
            userEmail,
            userPassword: hidePassward,
            userPhone,
            profileImg,
            isSeller
        })

        console.log("createUser", createUser)

        const userData = {
            _id: createUser._id,
            userName: createUser.userName,
            userEmail: createUser.userEmail,
            userPhone: createUser.userPhone,
            profileImg: createUser.profileImg,
            role: createUser.role
        }

        const payload = { name: createUser.userName, email: createUser.userEmail, role: createUser.role }
        const token = await createToken(payload)
        res.status(201).send({
            message: 'User created successfully',
            user: userData,
            token
        })
    } catch (error) {
        console.log(error)
        res.status(500).json({
            message: 'Internal Server Error',
            error: error.message
        })
    }
}

const loginUser = async (req, res) => {
    try {
        const { userEmail, userPassword } = req.body

        if (!userEmail || !userPassword) {
            return res.status(400).send({
                message: "Data Required"
            })
        }

        const user = await userModel.findOne({ userEmail }).select('+userPassword')
        if (!user) {
            return res.status(401).json({ message: 'Invalid email or password' })
        }
        const isPasswordValid = await decodePassword(userPassword, user.userPassword)
        if (!isPasswordValid) {
            return res.status(401).json({
                message: "Invalid email or password"
            })
        }
        const payload = {
            name: user.userName,
            email: user.userEmail,
            role: user.role,
        }

        const token = await createToken(payload)

        const userData = {
            _id: user._id,
            userName: user.userName,
            userEmail: user.userEmail,
            userPhone: user.userPhone,
            role: user.role,
            isSeller: user.isSeller,
            verificationStatus: user.verificationStatus,
        }

        res.status(200).json({
            message: "Login Successful",
            user: userData,
            token,
            role: user.role
        })
    }
    catch (error) {
        console.log(error)
        res.status(500).json({
            message: 'Internal Server Error',
            error: error.message
        })
    }
}

const updateUserToSeller = async (req, res) => {
    try {
        console.log("email", req.email)

        const {

            companyName,
            panNo,
            userPhone
        } = req.body

        if (!companyName || !panNo) {
            return res.status(400).json({
                message: "All fields are required"
            })
        }

        const updateSeller = await userModel.findOneAndUpdate(
            { userEmail: req.email },
            {
                companyName,
                panNo,
                userPhone,
                verificationStatus: "Pending"
            },
            { new: true }
        )

        if (!updateSeller) {
            return res.status(404).json({
                message: "User not found"
            })
        }

        res.status(200).json({
            message: "Your account is under verification",
            user: updateSeller
        })

    } catch (error) {

        console.log(error)

        res.status(500).json({
            message: "Internal Server Error",
            error: error.message
        })

    }
}



const adminApproval = async (req, res) => {

    try {

        const { verificationStatus } = req.body

        if (!verificationStatus) {

            return res.status(400).json({
                message: "Data Required"
            })
        }

        const updateData = {
            verificationStatus
        }

        if (verificationStatus === "Approved") {
            updateData.isSeller = true
        }

        if (verificationStatus === "Rejected") {
            updateData.isSeller = false
        }

        const updateStatus = await userModel.findOneAndUpdate(
            { userEmail: req.email },
            updateData,
            { new: true }
        )

        if (!updateStatus) {

            return res.status(404).json({
                message: "User not found"
            })
        }

        res.status(200).json({
            message: "Verification status updated successfully",
            user: updateStatus
        })

    } catch (error) {

        console.log(error)

        res.status(500).json({
            message: "Internal Server Error",
            error: error.message
        })
    }
}

const getUserData = async (req, res) => {

    try {
        const userData = await userModel.findOne({ userEmail: req.email })

        if (!userData) {
            return res.status(404).json({
                message: "User not found"
            })
        }
        console.log("User Data", userData)
        res.status(200).json({
            message: "User data retrieved successfully",
            user: userData
        })
    } catch (error) {

        console.log(error)
        res.status(500).json({
            message: "Internal Server Error",
            error: error.message
        })
    }
}

const getAdminStats = async (req, res) => {
    try {
        const [totalProperties, totalUsers, approvedSellers, pendingProperties, pendingSellers] = await Promise.all([
            propertyModel.countDocuments(),
            userModel.countDocuments({ role: "user" }),
            userModel.countDocuments({ isSeller: true, verificationStatus: "Approved" }),
            propertyModel.countDocuments({ status: "Pending" }),
            userModel.countDocuments({ verificationStatus: "Pending" }),
        ])
        res.status(200).json({ totalProperties, totalUsers, approvedSellers, pendingProperties, pendingSellers })
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error", error: error.message })
    }
}

const getAllUsers = async (req, res) => {
    try {
        const { searchkeyword, page = 1, limit = 10, role } = req.query

        const query = {}

        if (searchkeyword) {
            query.userName = { $regex: searchkeyword, $options: "i" }
        }

        if (role === "seller") {
            query.isSeller = true
            query.verificationStatus = "Approved"
        } else if (role === "user") {
            query.role = "user"
            query.isSeller = false
        }

        const skip = (page - 1) * limit
        const total = await userModel.countDocuments(query)
        const users = await userModel
            .find(query)
            .select("userName userEmail companyName userPhone isSeller verificationStatus createdAt")
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(Number(limit))

        res.status(200).json({ message: "Users Data", users, total, page: Number(page), limit: Number(limit) })
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error", error: error.message })
    }
}

const getPendingSellers = async (req, res) => {
    try {
        const users = await userModel
            .find({ verificationStatus: "Pending" })
            .select("userName userEmail companyName panNo userPhone createdAt")
            .sort({ createdAt: -1 })
        res.status(200).json({ users })
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error", error: error.message })
    }
}

const getRecentProperties = async (req, res) => {
    try {
        const { page = 1, limit = 10 } = req.query
        const skip = (page - 1) * limit
        const total = await propertyModel.countDocuments()
        const properties = await propertyModel
            .find()
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(Number(limit))
            .populate("postedBy", "userName userEmail")
        res.status(200).json({ properties, total })
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error", error: error.message })
    }
}

const approveProperty = async (req, res) => {
    try {
        const property = await propertyModel.findByIdAndUpdate(req.params.id, { status: "Published" }, { new: true })
        if (!property) return res.status(404).json({ message: "Property not found" })
        res.status(200).json({ message: "Property approved", property })
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error", error: error.message })
    }
}

const rejectProperty = async (req, res) => {
    try {
        const property = await propertyModel.findByIdAndUpdate(req.params.id, { status: "Rejected" }, { new: true })
        if (!property) return res.status(404).json({ message: "Property not found" })
        res.status(200).json({ message: "Property rejected", property })
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error", error: error.message })
    }
}


const approveSeller = async (req, res) => {
    try {
        const user = await userModel.findByIdAndUpdate(
            req.params.id,
            { isSeller: true, verificationStatus: "Approved" },
            { new: true }
        )
        if (!user) return res.status(404).json({ message: "User not found" })

        sendSellerApprovedMail({
            to: user.userEmail,
            userName: user.userName,
        }).catch(err => console.error("Mail error:", err))

        res.status(200).json({ message: "Seller approved", user })
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error", error: error.message })
    }
}

const rejectSeller = async (req, res) => {
    try {
        const user = await userModel.findByIdAndUpdate(
            req.params.id,
            { verificationStatus: "Rejected" },
            { new: true }
        )
        if (!user) return res.status(404).json({ message: "User not found" })

        sendSellerRejectedMail({
            to: user.userEmail,
            userName: user.userName,
        }).catch(err => console.error("Mail error:", err))

        res.status(200).json({ message: "Seller rejected", user })
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error", error: error.message })
    }
}

export default {
    createUser,
    loginUser,
    getAllUsers,
    updateUserToSeller,
    getUserData,
    getAdminStats,
    getRecentProperties,
    getPendingSellers,
    approveProperty,
    rejectProperty,
    approveSeller,
    rejectSeller
}