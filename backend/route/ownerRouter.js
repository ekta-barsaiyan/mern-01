const express = require("express");
const router = express.Router();
const {login, loginCheck} = require("../controllers/ownerController")

router.get("/",login)

router.post("/loginCheck",loginCheck)

module.exports = router;