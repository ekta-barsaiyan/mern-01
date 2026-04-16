const express = require("express");
const router = express.Router();
const {product,createProduct,productList,productFilter} = require("../controllers/productController");
const { isLoggedIn } = require("../middleware/isLoggedIn");
const upload = require('../config/multer-config');

router.get("/",  product)
router.post("/createProduct",upload.single("image"),createProduct)
router.get("/products",productList)

router.post("/productFilter",productFilter)

module.exports = router;