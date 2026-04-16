const productModel = require("../models/product-model");

const product = (req,res)=>{
    res.render("product")
}
const createProduct = async (req,res)=>{
    const {name,price,disPercent,category} = req.body;
    const image = req.file ? req.file.filename : null;
    const createdProduct = await productModel.create({
        name,
        price,
        disPercent,
        category,
        image
    })
    res.redirect("/product");
}

const productFilter = async (req,res)=>{
    const {category} = req.body;
    const products = await productModel.find({ category: category })
    res.json({status:true, products})
}

const productList = async (req,res)=>{
    const products = await productModel.find();
    res.json({status:true, products})
   
}
module.exports = {product,createProduct,productList,productFilter}