const express = require("express")
const cors = require("cors")
const mongoose = require("mongoose")
const user = require("./moduel/moduel")


const app = express()

app.use(express.json())
app.use(cors())
const port = 5000

mongoose.connect("mongodb://127.0.0.1:27017/taskflow")

app.get("/taskflow", async (req, res) => {
    const data = await user.find()
    res.json(data)
})


app.post("/taskflow", (req, res) => {
    try {
        const taskflow = req.body
        const data = user.create(taskflow)
        res.json(data)

    } catch (err) {
        res.status(500).res.json(err)
    }


})

app.put("/taskflow/:id", async (req, res) => {
    const update = await user.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true })
    res.json(update)


})

app.delete("/taskflow/:id", async (req, res) => {

    await user.findByIdAndDelete(req.params.id)
    res.json({ message: "task delete" })

})


app.listen(port, () => {
    console.log("server connected")
})