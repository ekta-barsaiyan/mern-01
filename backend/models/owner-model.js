const mongoose = require("mongoose");
require("../config/mongoose-connection");

const ownerSchema =mongoose.Schema({
    firstName:String,
    lastName:String,
    email:String,
    password:String,
    contact:Number,
    image:String
})
module.exports =mongoose.model("owner",ownerSchema);
