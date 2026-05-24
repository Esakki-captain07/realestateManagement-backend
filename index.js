import express from 'express'
import cors from 'cors'
import 'dotenv/config.js'
import userRouter from './router/userRouter.js'
import propertiesRouter from './router/propertiesRouter.js'
import enquiryRouter from "./router/enquiry.js"
import commonRouter from "./router/common.js"
import swaggerUi from "swagger-ui-express"
import YAML from "yamljs"

const app = express()
const PORT = process.env.PORT || 3000

const swaggerDocument = YAML.load("./api.yaml")

app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument))

app.use("/uploads", express.static("uploads"))


app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use('/common', commonRouter)
app.use('/users', userRouter)
app.use('/properties', propertiesRouter)
app.use("/enquiry", enquiryRouter)



app.get('/', (req, res) => {
  res.send('SERVER IS RUNNING')
}
)

app.listen(PORT, () => console.log(`Server listening on port ${PORT}`))