import mongoose from "mongoose";
import 'dotenv/config.js'


const URL = `${process.env.MONGODB_URI}/${process.env.MONGODB_NAME}`

mongoose.connect(URL)
    .then(() => console.log("Connected to MongoDB"))
    .catch((err) => console.log("Error connecting to MongoDB", err))

export default mongoose