const { Router } = require("express");
const uploadRouter = Router();
const uploadController = require('../controllers/uploadController')
const multer = require('multer');
require('../config/multer')
require('../config/supabase')

const upload = multer({ dest: 'uploads/' });

uploadRouter.post('', upload.single('file'), uploadController.uploadFile)

module.exports = uploadRouter;