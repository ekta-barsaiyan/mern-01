const ownerModel = require("../models/owner-model");
const bcrypt = require('bcrypt');
const {generateToken} = require("../utils/generateToken")

const login = (req,res)=>{
    res.render("adminLogin")
}

const loginCheck = async (req,res)=>{
    const {email,password} = req.body;
    const ownerCheck = await ownerModel.findOne({email});
     if(!ownerCheck){
        return res.send("Invalid Credentials!!!")
    }
    bcrypt.compare(password, ownerCheck.password, function(err, result) {
        if(result){
                const token = generateToken(ownerCheck);
                res.cookie("token", token);
                res.send("successfull")
        }
        else{
            console.log("wrong")
        }
    });
}

module.exports = {login, loginCheck}