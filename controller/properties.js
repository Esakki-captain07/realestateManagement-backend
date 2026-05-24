import propertyModel from "../model/propertiesModel.js";
import userModel from "../model/userModel.js";


const createProperty = async (req, res) => {
    try {
        const { title, description, price, propertyType, propertyMethod, facilities } = req.body

        const location =
            typeof req.body.location === "string"
                ? JSON.parse(req.body.location)
                : req.body.location

        if (!title || !description || !price || !location || !propertyType || !propertyMethod) {
            return res.status(400).json({ message: "All required fields must be provided" })
        }

        const userRole = await userModel.findOne({ userEmail: req.email })
        if (!userRole?.isSeller) {
            return res.status(403).json({ message: "Seller verification required" })
        }

        const createdProperty = await propertyModel.create({
            title, description, price, location,
            propertyType, propertyMethod, postedBy: userRole._id,
            facilities: facilities || [],
            images: req.files?.map(
                file => `/uploads/${file.filename}`
            ) || []
        })

        res.status(201).json({
            message: "Property created successfully",
            property: createdProperty
        })

    } catch (error) {
        res.status(500).json({ message: "Internal Server Error", error: error.message })
    }
}

const getAllProperties = async (req, res) => {
    try {

        const { searchKeyword, state, city, propertyType, propertyMethod, page = 1, limit = 10 } = req.body

        let query = {}

        if (searchKeyword) {
            query.$or = [
                {
                    title: {
                        $regex: searchKeyword,
                        $options: "i"
                    }
                },
                {
                    propertyType: {
                        $regex: searchKeyword,
                        $options: "i"
                    }
                },
                {
                    "location.city": {
                        $regex: searchKeyword,
                        $options: "i"
                    }
                },
                {
                    "location.state": {
                        $regex: searchKeyword,
                        $options: "i"
                    }
                }
            ]
        }

        if (state) {
            query["location.state"] = {
                $regex: state,
                $options: "i"
            }
        }

        if (city) {
            query["location.city"] = {
                $regex: city,
                $options: "i"
            }
        }

        if (propertyType) {
            query.propertyType = propertyType
        }

        if (propertyMethod) {
            query.propertyMethod = propertyMethod
        }

        const skip = (Number(page) - 1) * Number(limit)

        const properties = await propertyModel
            .find(query)
            .populate("postedBy", "userName userEmail profileImg")
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(Number(limit))

        const totalProperties = await propertyModel.countDocuments(query)

        return res.status(200).json({
            message: "Properties retrieved successfully",
            totalProperties,
            currentPage: Number(page),
            totalPages: Math.ceil(
                totalProperties / Number(limit)
            ),
            properties
        })

    } catch (error) {
        console.log(error)
        return res.status(500).json({
            message: "Internal Server Error"
        })
    }
}

const myListings = async (req, res) => {
    try {

        const user = await userModel.findOne({
            userEmail: req.email
        })

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            })
        }

        const { search = "", propertyType = "", propertyMethod = "", status = "", sortBy = "createdAt", order = "desc", page = 1, limit = 10,
        } = req.query

        const filter = { postedBy: user._id }

        if (search.trim()) {
            filter.$or = [
                { title: { $regex: search, $options: "i" } },
                { "location.city": { $regex: search, $options: "i" } },
            ]
        }

        if (propertyType) filter.propertyType = propertyType
        if (propertyMethod) filter.propertyMethod = propertyMethod
        if (status) filter.verificationStatus = status

        const sortOrder = order === "asc" ? 1 : -1
        const sortFields = ["createdAt", "price", "title"]
        const sortKey = sortFields.includes(sortBy) ? sortBy : "createdAt"
        const sortObj = { [sortKey]: sortOrder }

        const pageNum = Math.max(1, parseInt(page))
        const limitNum = Math.min(50, Math.max(1, parseInt(limit)))
        const skip = (pageNum - 1) * limitNum

        const [properties, total] = await Promise.all([
            propertyModel
                .find(filter)
                .sort(sortObj)
                .skip(skip)
                .limit(limitNum),
            propertyModel.countDocuments(filter),
        ])

        return res.status(200).json({
            success: true,
            properties,
            pagination: {
                total,
                page: pageNum,
                limit: limitNum,
                totalPages: Math.ceil(total / limitNum),
            },
        })

    } catch (error) {
        console.log(error)
        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        })
    }
}

const viewProperty = async (req, res) => {

    try {

        const { id } = req.params

        const property = await propertyModel.findById(id).populate(
            "postedBy",
            "userName companyName userPhone profileImg userEmail"
        )

        if (!property) {
            return res.status(404).json({
                message: "Property not found"
            })
        }

        return res.status(200).json({
            message: "Property retrieved successfully",
            property
        })

    } catch (error) {
        console.log(error)
        return res.status(500).json({
            message: "Internal Server Error"
        })
    }
}

const updateProperty = async (req, res) => {
    try {
        const { id } = req.params

        const user = await userModel.findOne({
            userEmail: req.email
        })

        const property = await propertyModel.findById(id)

        if (!property) {
            return res.status(404).json({ success: false, message: "Property not found" })
        }

        if (property.postedBy.toString() !== user._id.toString()) {
            return res.status(403).json({ success: false, message: "Unauthorized" })
        }

        const { location, ...rest } = req.body

        const updateData = { ...rest }

        if (location) {
            if (location.city) updateData["location.city"] = location.city
            if (location.state) updateData["location.state"] = location.state
            if (location.address) updateData["location.address"] = location.address
        }

        const updated = await propertyModel.findByIdAndUpdate(
            id,
            { $set: updateData },
            { new: true }
        )

        return res.status(200).json({
            success: true,
            message: "Property updated successfully",
            property: updated
        })

    } catch (error) {
        console.log(error)
        return res.status(500).json({ success: false, message: "Internal Server Error" })
    }
}

const deleteProperty = async (req, res) => {

    try {

        const { id } = req.params

        const user = await userModel.findOne({
            userEmail: req.email
        })

        const property = await propertyModel.findById(id)

        if (!property) {

            return res.status(404).json({

                success: false,

                message: "Property not found"
            })
        }

        if (
            property.postedBy.toString() !==
            user._id.toString()
        ) {

            return res.status(403).json({

                success: false,

                message: "Unauthorized"
            })
        }

        await propertyModel.findByIdAndDelete(id)

        return res.status(200).json({

            success: true,

            message: "Property deleted successfully"
        })

    } catch (error) {

        console.log(error)

        return res.status(500).json({

            success: false,

            message: "Internal Server Error"
        })
    }
}

export default {
    createProperty,
    getAllProperties,
    viewProperty,
    myListings,
    updateProperty,
    deleteProperty
}