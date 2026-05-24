import mongoose from "../dbConfig.js"
import bcrypt from "bcrypt"
import userModel from "../model/userModel.js"
import propertyModel from "../model/propertiesModel.js"

const demoData = async (req, res) => {

    try {
        const password = await bcrypt.hash("123", 10)
        await userModel.deleteMany({})
        await propertyModel.deleteMany({})
        const users = await userModel.insertMany([
            {
                userName: "Admin One",
                userEmail: "admin1@gmail.com",
                userPassword: password,
                role: "admin",
                isSeller: true,
                isVerified: true,
                verificationStatus: "Approved",
                userPhone: 9876543210
            },
            {
                userName: "Admin Two",
                userEmail: "admin2@gmail.com",
                userPassword: password,
                role: "admin",
                isSeller: true,
                isVerified: true,
                verificationStatus: "Approved",
                userPhone: 9876543211
            },
            {
                userName: "Esakki",
                userEmail: "esakki@gmail.com",
                userPassword: password,
                role: "user",
                isSeller: true,
                isVerified: true,
                verificationStatus: "Approved",
                companyName: "Esakki Estates",
                panNo: "ABCDE1234F",
                userPhone: 9000000001
            },
            {
                userName: "Karthik",
                userEmail: "karthik@gmail.com",
                userPassword: password,
                role: "user",
                isSeller: true,
                isVerified: true,
                verificationStatus: "Approved",
                companyName: "Dream Homes Realty",
                panNo: "ABCDE2234F",
                userPhone: 9000000002
            },
            {
                userName: "Priya",
                userEmail: "priya@gmail.com",
                userPassword: password,
                role: "user",
                isSeller: true,
                isVerified: true,
                verificationStatus: "Approved",
                companyName: "Priya Properties",
                panNo: "ABCDE3234F",
                userPhone: 9000000004
            },
            {
                userName: "Rajan",
                userEmail: "rajan@gmail.com",
                userPassword: password,
                role: "user",
                isSeller: true,
                isVerified: true,
                verificationStatus: "Approved",
                companyName: "Rajan Real Estate",
                panNo: "ABCDE4234F",
                userPhone: 9000000005
            },
            {
                userName: "Raju",
                userEmail: "raju@gmail.com",
                userPassword: password,
                role: "user",
                isSeller: false,
                isVerified: false,
                verificationStatus: "Pending",
                userPhone: 9000000003
            },
            {
                userName: "Meena",
                userEmail: "meena@gmail.com",
                userPassword: password,
                role: "user",
                isSeller: false,
                isVerified: false,
                verificationStatus: "Pending",
                userPhone: 9000000006
            }
        ])

        const seller1 = users[2]
        const seller2 = users[3]
        const seller3 = users[4]
        const seller4 = users[5]

        await propertyModel.insertMany([
            {
                title: "3 BHK Luxury Villa in Anna Nagar",
                description: "Spacious 3 BHK villa with private garden, covered parking, and 24/7 security. Located in one of Chennai's most sought-after residential areas. Close to schools, hospitals, and shopping malls.",
                price: 8500000,
                location: { city: "Chennai", state: "Tamil Nadu", address: "Anna Nagar, Chennai" },
                propertyType: "house",
                propertyMethod: "sale",
                postedBy: seller1._id,
                facilities: ["Parking", "Security", "Garden"],
                verificationStatus: "Approved",
                images: [
                    "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800",
                    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800",
                    "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800"
                ]
            },
            {
                title: "2 BHK Apartment for Rent in Adyar",
                description: "Well-maintained 2 BHK apartment on the 4th floor with sea breeze. Fully furnished with modular kitchen, wardrobes, and air conditioning. Ideal for small families or working professionals.",
                price: 28000,
                location: { city: "Chennai", state: "Tamil Nadu", address: "Adyar, Chennai" },
                propertyType: "apartment",
                propertyMethod: "rent",
                postedBy: seller2._id,
                facilities: ["Parking", "Wi-Fi", "Security"],
                verificationStatus: "Approved",
                images: [
                    "https://images.unsplash.com/photo-1522708323590-d8be580f8b8f?w=800",
                    "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800",
                    "https://images.unsplash.com/photo-1484154218962-a197022b6ac2?w=800"
                ]
            },
            {
                title: "Commercial Plot in OMR",
                description: "Prime commercial land on the Old Mahabalipuram Road IT corridor. Excellent investment opportunity with 60 feet road frontage. Suitable for office buildings, IT parks, or retail development.",
                price: 22000000,
                location: { city: "Chennai", state: "Tamil Nadu", address: "OMR, Chennai" },
                propertyType: "land",
                propertyMethod: "sale",
                postedBy: seller3._id,
                facilities: [],
                verificationStatus: "Approved",
                images: [
                    "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800",
                    "https://images.unsplash.com/photo-1464082354059-27db6ce50048?w=800"
                ]
            },
            {
                title: "Modern 3 BHK Apartment in Whitefield",
                description: "Contemporary apartment in a gated community with world-class amenities. Features include a fully equipped gym, swimming pool, and landscaped garden. Close to major IT companies.",
                price: 9200000,
                location: { city: "Bangalore", state: "Karnataka", address: "Whitefield, Bangalore" },
                propertyType: "apartment",
                propertyMethod: "sale",
                postedBy: seller2._id,
                facilities: ["Gym", "Pool", "Parking", "Security"],
                verificationStatus: "Approved",
                images: [
                    "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800",
                    "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?w=800",
                    "https://images.unsplash.com/photo-1554995207-c18c203602cb?w=800"
                ]
            },
            {
                title: "2 BHK Flat for Rent in HSR Layout",
                description: "Semi-furnished 2 BHK flat in a prime location. Walking distance from HSR layout bus stand and supermarkets. Suitable for IT professionals working in nearby tech parks.",
                price: 32000,
                location: { city: "Bangalore", state: "Karnataka", address: "HSR Layout, Bangalore" },
                propertyType: "apartment",
                propertyMethod: "rent",
                postedBy: seller1._id,
                facilities: ["Parking", "Security", "Wi-Fi"],
                verificationStatus: "Approved",
                images: [
                    "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?w=800",
                    "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800"
                ]
            },
            {
                title: "4 BHK Villa in Sarjapur Road",
                description: "Premium villa in a gated community with private pool. Designed with modern architecture, this villa features a spacious living area, modular kitchen, and landscaped garden.",
                price: 18500000,
                location: { city: "Bangalore", state: "Karnataka", address: "Sarjapur Road, Bangalore" },
                propertyType: "house",
                propertyMethod: "sale",
                postedBy: seller4._id,
                facilities: ["Pool", "Gym", "Parking", "Garden", "Security"],
                verificationStatus: "Approved",
                images: [
                    "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800",
                    "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800",
                    "https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=800"
                ]
            },

            {
                title: "Sea View Apartment in Bandra",
                description: "Luxurious apartment with panoramic sea view from the living room and master bedroom. Premium fittings, marble flooring, and designer interiors. Walking distance from Bandstand.",
                price: 25000000,
                location: { city: "Mumbai", state: "Maharashtra", address: "Bandra West, Mumbai" },
                propertyType: "apartment",
                propertyMethod: "sale",
                postedBy: seller1._id,
                facilities: ["Gym", "Pool", "Parking", "Security"],
                verificationStatus: "Approved",
                images: [
                    "https://images.unsplash.com/photo-1494526585095-c41746248156?w=800",
                    "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800",
                    "https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=800"
                ]
            },
            {
                title: "1 BHK Flat for Rent in Andheri",
                description: "Compact and well-maintained 1 BHK near Andheri metro station. Ideal for working professionals. Semi-furnished with basic amenities.",
                price: 35000,
                location: { city: "Mumbai", state: "Maharashtra", address: "Andheri East, Mumbai" },
                propertyType: "apartment",
                propertyMethod: "rent",
                postedBy: seller3._id,
                facilities: ["Parking", "Security"],
                verificationStatus: "Approved",
                images: [
                    "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800",
                    "https://images.unsplash.com/photo-1484154218962-a197022b6ac2?w=800"
                ]
            },

            {
                title: "3 BHK Apartment in Gachibowli",
                description: "Modern apartment in the heart of Hyderabad's IT hub. Close to major tech companies, malls, and restaurants. Well-ventilated rooms with balcony views.",
                price: 7800000,
                location: { city: "Hyderabad", state: "Telangana", address: "Gachibowli, Hyderabad" },
                propertyType: "apartment",
                propertyMethod: "sale",
                postedBy: seller2._id,
                facilities: ["Gym", "Parking", "Security", "Wi-Fi"],
                verificationStatus: "Approved",
                images: [
                    "https://images.unsplash.com/photo-1574362848149-11496d93a7c7?w=800",
                    "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?w=800"
                ]
            },
            {
                title: "Commercial Land in HiTech City",
                description: "Premium commercial land in HiTech City with excellent connectivity. Ideal for IT office, hotel, or retail complex. HMDA approved layout with clear title.",
                price: 15000000,
                location: { city: "Hyderabad", state: "Telangana", address: "HiTech City, Hyderabad" },
                propertyType: "land",
                propertyMethod: "sale",
                postedBy: seller4._id,
                facilities: [],
                verificationStatus: "Approved",
                images: [
                    "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800"
                ]
            },

            {
                title: "2 BHK House for Rent in KK Nagar",
                description: "Affordable and spacious 2 BHK house with independent entrance. Located near main market, schools, and bus stand. Suitable for family.",
                price: 12000,
                location: { city: "Madurai", state: "Tamil Nadu", address: "KK Nagar, Madurai" },
                propertyType: "house",
                propertyMethod: "rent",
                postedBy: seller1._id,
                facilities: ["Parking"],
                verificationStatus: "Approved",
                images: [
                    "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800",
                    "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800"
                ]
            },
            {
                title: "Residential Plot in Anna Nagar Madurai",
                description: "DTCP approved residential plot in Anna Nagar. Clear title, good road access, and water connection available. Ideal for independent house construction.",
                price: 3500000,
                location: { city: "Madurai", state: "Tamil Nadu", address: "Anna Nagar, Madurai" },
                propertyType: "land",
                propertyMethod: "sale",
                postedBy: seller3._id,
                facilities: [],
                verificationStatus: "Approved",
                images: [
                    "https://images.unsplash.com/photo-1464082354059-27db6ce50048?w=800"
                ]
            },

            {
                title: "3 BHK Apartment in RS Puram",
                description: "Brand new 3 BHK apartment in a prime residential area. Modern fittings, granite flooring, and spacious balcony. Located near IT parks and educational institutions.",
                price: 5800000,
                location: { city: "Coimbatore", state: "Tamil Nadu", address: "RS Puram, Coimbatore" },
                propertyType: "apartment",
                propertyMethod: "sale",
                postedBy: seller4._id,
                facilities: ["Parking", "Security", "Gym"],
                verificationStatus: "Approved",
                images: [
                    "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800",
                    "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800"
                ]
            },
            {
                title: "Independent Villa for Lease in Peelamedu",
                description: "Fully furnished villa available for long-term lease. Features 3 bedrooms, living room, modular kitchen, and parking. Ideal for corporate or family stay.",
                price: 55000,
                location: { city: "Coimbatore", state: "Tamil Nadu", address: "Peelamedu, Coimbatore" },
                propertyType: "house",
                propertyMethod: "rent",
                postedBy: seller2._id,
                facilities: ["Parking", "Garden", "Security"],
                verificationStatus: "Approved",
                images: [
                    "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800",
                    "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800"
                ]
            },
        ])

        return res.status(201).json({
            success: true,
            message: "Demo data inserted successfully"
        })

    } catch (error) {
        console.log(error)
        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        })
    }
}

const createContact = async (req, res) => {

    try {

        const db = mongoose.connection.db

        const { name, subject, message } = req.body
        if (name?.trim() || !subject?.trim() || !message?.trim()) {
            return res.status(400).json({
                message: "All fields are required"
            })
        }

        let userId = null

        if (req.email) {
            const user = await userModel.findOne({
                userEmail: req.email
            })
            if (user) {
                userId = user._id
            }
        }

        const result = await db.collection("contacts").insertOne({
            userId, name: name.trim(),
            subject: subject.trim(),
            message: message.trim(),
            createdAt: new Date()
        })

        return res.status(201).json({
            success: true,
            message: "Message sent successfully",
            insertedId: result.insertedId
        })

    } catch (error) {
        console.log(error)
        return res.status(500).json({
            message: "Internal Server Error"
        })
    }
}

export default {

    createContact,
    demoData
}