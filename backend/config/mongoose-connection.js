const mongoose = require("mongoose");
const config = require("config");
const dbgr = require("debug")("development:mongoose");

mongoose.connect(`${config.get("MONGO_URI")}/mern-db`)
.then(function(){
    dbgr("connected!!!!");
    
}).catch(function(err){
    dbgr("not connected");
})

module.exports = mongoose.connection;