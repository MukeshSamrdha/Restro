const Manager = require('../../models/manager')
const bcrypt = require('bcrypt');
const managersignup = async (req, res) => {
    try {
        const { firstname, lastname, email, phonenumber, createpassword, confirmpassword }=req.body;
        const exist = await Manager.findOne({ email })
        if (!exist) {
            const bcryptpassword = await bcrypt.hash(createpassword, 10);
            const manager = new Manager({
                firstname,
                lastname,
                email,
                phonenumber,
                createpassword:bcryptpassword,
                confirmpassword:bcryptpassword
            });
            manager.save().then(() => {
                res.status(200).json({message:"Manager Added Successfully"})
            }).catch(() => {
                res.status(400).json({message:"Something Went Wrong!"})
            })
        } else {
            res.status(400).json({message:"Email Already Exists!"})
        }
    } catch {
        console.log("Internal Error")
        res.status(500).json({ message: "Something Went Wrong!" });
    }
}

module.exports = { managersignup };