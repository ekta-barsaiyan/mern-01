const jwt = require("jsonwebtoken");


const generateToken=(user)=>{ 
   
   return jwt.sign({ userId:user._id, userEmail: user.email}, process.env.JWT_KEY);
}

module.exports.generateToken  = generateToken;