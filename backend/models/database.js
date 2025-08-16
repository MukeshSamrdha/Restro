const mongoose = require('mongoose')
require("dotenv").config();
URI = process.env.MONGO_DB_COMPASS_URI

mongoose.connect(URI, {
    serverSelectionTimeoutMS:3000
}).then(() => {
    console.log("Database is successfully connected!")
}).catch((err) => {
    console.log("Connection with database failed!")
    console.log(err)
})
