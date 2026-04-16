const mongoose = require("mongoose");
require("../config/mongoose-connection");

const productSchema =mongoose.Schema({
    name:String,
    price:Number,
    disPercent:{
        type:Number,
        default:0
    },
    category:Number,
    status:{
        type:Number,
        default:1
    },
    image:String,
})

module.exports =mongoose.model("product",productSchema);
