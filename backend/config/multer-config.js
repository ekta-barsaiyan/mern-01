const multer = require('multer');
const crypto = require("crypto");
const path =require("path")

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "public/images");
  },
  filename: (req, file, cb) => {
    crypto.randomBytes(12, (err, buf) => {
        const fn = buf.toString('hex') + path.extname(file.originalname);
        cb(null, fn)
    })  
  }
});

const upload = multer({ storage });
module.exports = upload;

