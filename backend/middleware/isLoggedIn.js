const jwt = require("jsonwebtoken");
const userModel = require("../models/user-model");
const cookieParser = require('cookie-parser')

const isLoggedIn = async (req,res,next)=>{
    const token=req.cookies.token;
    if(token === ""){                                                                                                                           
        return res.json({status:false, message:"Not Authorized!!"})
    }
   
   const decoded = jwt.verify(token, process.env.JWT_KEY);
   let user = await userModel.findOne({email:decoded.userEmail}).select("-password");
   req.user = user;
    next();
}

module.exports.isLoggedIn = isLoggedIn;