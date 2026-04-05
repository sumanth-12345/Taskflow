const mongoose = require("mongoose")



const userschema = new mongoose.Schema({
    name: String,
    task: String,
    description: String,
    status: String
})

const user = mongoose.model("status", userschema)

module.exports = user