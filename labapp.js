const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")

const app = express()
app.use(cors())
app.use(express.json())

mongoose.connect("mongodb+srv://adrian:adrian123@cluster0.veegpvo.mongodb.net/labdb").then(
    () => {
        console.log("MongoDB connected")
    }
).catch((err) => (console.log(err)))


const Lab = mongoose.model("Lab", new mongoose.Schema(
    {
        name: String,
        dept: String,
        sem: String,
        course: String,
        systemNumber: String,
        loginTime: String,
        logoutTime: String,
        date: String
    }
))

app.get("/test", (req, res) => {
    res.send("hello")
})

app.post("/add-entry", async (req, res) => {
    await Lab.create(req.body)
    res.json({ "status": "success" })
})

app.get("/view-entry", async (req, res) => {
    const entries = await Lab.find()
    res.json(entries)
})


app.listen(3000, () => {
    console.log("Server started")
})