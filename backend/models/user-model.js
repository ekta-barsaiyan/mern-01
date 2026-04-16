const mongoose = require("mongoose");
require("../config/mongoose-connection");

const userSchema =mongoose.Schema({
    firstName:String,
    lastName:String,
    email:String,
    password:String,
    contact:Number,
    image:String,    
})

module.exports =mongoose.model("user",userSchema);