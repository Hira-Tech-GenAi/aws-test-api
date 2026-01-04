require("dotenv").config()

const express = require("express")
const userRouter = require("./routes/user.routes")
const { connectMongoDb } = require("./db/connection")


const app = express()

const PORT = process.env.PORT || 3000


//------database mongodb connect  
connectMongoDb(process.env.MONGODB_URL)

//------middleware
app.use(express.json())

//?---routes

//------helth check

app.get("/", (req, res) => {
  res.status(200).send("Helth check success: Server is is is running")
})

app.use("/useradata", userRouter)

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
})