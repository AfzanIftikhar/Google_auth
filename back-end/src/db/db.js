const mongoose = require("mongoose")
const dns = require('dns')
dns.setServers(['8.8.8.8' , "8.8.4.4"])

async function connectDB() {

    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log("database connect successfully...")
    } catch (error) {
        console.log("Unable to connected to database" , error)
        
    }
    
}


module.exports = connectDB