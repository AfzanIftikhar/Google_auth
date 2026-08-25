const mongoose = require("mongoose")

const authSchema = new mongoose.Schema({
    name:{
        type:String
    },
    email:{
        type:String
    },
    image:{
        type:String
    }
})



const authModel = mongoose.model("GoogleAuth" , authSchema)

module.exports = authModel