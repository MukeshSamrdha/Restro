const express = require('express')
const cors=require('cors');
const { extend } = require('joi');
const app = express()
const bodyparser = require('body-parser')
const managersignup=require('./controllers/manager/loginsignup')
app.use(cors()); 
app.use(express.json());
app.use(bodyparser.json())
app.use(bodyparser.urlencoded({ extended: true }))
require("./models/database");
require('dotenv').config()
const PORT = process.env.PORT
app.listen(PORT, () => {
    console.log("Backend Is Active!",PORT);
})

const managerRoutes = require("./Routes/manager.js")
const chefRoutes = require("./Routes/chef")
app.use("/manager", managerRoutes)
app.use("/chef",chefRoutes)