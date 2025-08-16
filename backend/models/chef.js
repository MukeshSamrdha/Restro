const mongoose = require('mongoose')

const chefschema = new mongoose.Schema({
    firstname: {
        type: String,
        required: true
    },
    lastname: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
    },
    phonenumber: {
        type: String,
        required: true
    },
    confirmpassword: {
        type: String,
        required: true
    },
    createpassword: {
        type: String,
        required: true
    },
    additionalnotes: {
        type: String
    }
}, { timestamps: true });

const Chef = mongoose.model("Chef", chefschema)
module.exports = Chef;