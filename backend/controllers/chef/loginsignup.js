const Chef = require("../../models/chef.js");
const bcrypt = require("bcrypt");
const chefsignup = async (req, res) => {
  try {
    const {
      firstname,
      lastname,
      email,
      phonenumber,
      createpassword,
      confirmpassword,
      additionalnotes
    } = req.body;
    const exist = await Chef.findOne({ email });
    if (!exist) {
      const bcryptpassword = await bcrypt.hash(createpassword, 10);
      const chef = new Chef({
        firstname,
        lastname,
        email,
        phonenumber,
        createpassword: bcryptpassword,
        confirmpassword: bcryptpassword,
        additionalnotes
      });
      chef
        .save()
        .then(() => {
          res.status(200).json({ message: "Chef Added Successfully" });
        })
        .catch(() => {
          res.status(400).json({ message: "Something Went Wrong!" });
        });
    } else {
      res.status(400).json({ message: "Email Already Exists!" });
    }
  } catch {
          console.log("Internal Error");
          res.status(500).json({ message: "Something Went Wrong!" });
  }
};

module.exports = { chefsignup };
