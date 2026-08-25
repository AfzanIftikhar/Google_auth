require("dotenv").config();
const express = require('express')
const authRoute = require("./router/authRoute")
const connectDB = require('./db/db')
const cors = require('cors')



const app = express()

app.use(cors())
app.use(express.json())


connectDB()

app.use("/auth" , authRoute)

module.exports = app