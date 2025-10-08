const { Router } = require("express");
const uploadRouter = Router();
const uploadController = require('../controllers/uploadController')
require('./config/multer')
require('./config/supabase')

uploadRouter.post('', upload.single('file'), uploadController.uploadFile)

module.exports = uploadRouter;