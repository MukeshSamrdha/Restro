const mongoose = require('mongoose')

const managerSchema = new mongoose.Schema({
    firstname: {
        type: String,
        required: true
    },
    lastname: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
    },
    phonenumber: {
        type: String,
        required: true
    },
    createpassword: {
        type: String,
        requied: true
    },
    confirmpassword: {
        type: String,
        required: true,
    }
},
{timestamps:true});

const Manager = mongoose.model("Manager", managerSchema);
module.exports = Manager;