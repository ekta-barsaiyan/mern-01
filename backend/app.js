const express= require("express");
const app = express();
const path = require("path")
const userModel = require("./models/user-model")
const productModel = require("./models/product-model");
const ownerModel  = require("./models/owner-model");
const userRouter = require("./route/userRouter");
const ownerRouter = require("./route/ownerRouter");
const productRouter = require("./route/productRouter");
const cookieParser = require('cookie-parser')
require("dotenv").config();
const cors = require("cors");

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);
app.use(cookieParser());
app.use(express.json());
app.set("view engine", "ejs");
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname,"public")))

app.get("/", (req,res)=>{
    console.log("hi ")
    res.send("Hello")
})

app.use("/user",userRouter)
app.use("/owner",ownerRouter)
app.use("/product", productRouter)

app.listen(3000)