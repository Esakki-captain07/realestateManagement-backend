import multer from "multer"
import fs from "fs"

if (!fs.existsSync("uploads")) {

    fs.mkdirSync("uploads")
}

const storage = multer.diskStorage({

    destination: function (req, file, cb) {

        cb(null, "uploads")
    },

    filename: function (req, file, cb) {

        const uniqueName =

            Date.now() +

            "-" +

            file.originalname

        cb(null, uniqueName)
    }
})

const fileUpload = multer({
    storage
})

export default fileUpload