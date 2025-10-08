const { Router } = require("express");
const uploadRouter = Router();
const uploadController = require('../controllers/uploadController')
const multer = require('multer');
require('../config/multer')
require('../config/supabase')
const path = require('path');


const storage = multer.diskStorage({
      destination: function (req, file, cb) {
        cb(null, 'uploads/'); // Files will be stored in the 'uploads' directory
      },
      filename: function (req, file, cb) {
        cb(null, Date.now() + path.extname(file.originalname)); // Unique filename
      }
});

const upload = multer({ storage: storage });

uploadRouter.post('', upload.single('file'), uploadController.uploadFile)

module.exports = uploadRouter;