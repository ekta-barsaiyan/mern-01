const express = require("express");
const router = express.Router();
const {login, registration,create,logout,loginCheck,userList,verify} = require("../controllers/userController");
const {isLoggedIn} = require("../middleware/isLoggedIn")
const upload = require('../config/multer-config');

router.get("/",login)
router.get("/registration",registration)
router.get("/logout",logout)
router.get("/userList",userList)
router.post("/create",upload.single("image"), create) 
router.post("/loginCheck",loginCheck)
router.get("/verify",isLoggedIn, verify )

module.exports = router;