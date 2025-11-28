const mongoose = require('mongoose')

const chatSchema = new mongoose.Schema({
    question : {type: String, required: true},
    answer: {type: String, requerid: true},
})

module.exports = mongoose.model("Chat", chatSchema)