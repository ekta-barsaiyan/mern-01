const userModel = require("../models/user-model");
const bcrypt = require('bcrypt');
const {generateToken} = require("../utils/generateToken");

const login = (req,res)=>{
    res.render("login")
}
const verify = (req,res)=>{   
    console.log(req.user)
    res.json({ status:true, user:req.user });
}

const registration = (req,res)=>{
        res.render("userRegistration")
}

const create =async (req,res)=>{    
    const {firstName, lastName, email, password, contact} =req.body;
    const userFind = await userModel.findOne({email});

    if(!userFind){
        bcrypt.genSalt(10, function(err, salt) {
            bcrypt.hash(password, salt, async function(err, hash) {                
                const userCreated = await userModel.create({
                    firstName,
                    lastName,
                    email,
                    password:hash,
                    contact,
                    image:req.file ? req.file.filename : null
                })
                const token = generateToken(userCreated);
                 res.cookie('token', token ); 
                res.json({status:true, message:"User Registration Successful!!"});
            });
        });
    }
    else{
        res.json({status:false, message:"Email Address already exist. Please Login"});
    }
}
const loginCheck= async (req,res)=>{
    const {email,password} = req.body;    
    const userCheck = await userModel.findOne({email});
    if(!userCheck){
        return res.json({message:"Please Registered your Email Address!!", status:false})
    }
    bcrypt.compare(password, userCheck.password, function(err, result) {
        if(result){
                const token = generateToken(userCheck);
                res.cookie("token", token);
                res.json({status:true , message:"Successfully Login!!"})
        }
        else{
            res.json({status:false, message:"Invalid Credentials!!"})
        }
    });

}
const logout = (req,res)=>{
    res.cookie("token","");
    res.json({status:true, message:"user logout successfully!!"})
}

const userList = async (req,res)=>{
const lists = await userModel.find();
res.json({ success: true, lists });
}
module.exports = {login, registration,create, logout,loginCheck,userList,verify}