require('../config/multer')
require('dotenv').config();

async function uploadFile(req, res) {
    console.log(req.file);
}

module.exports = {
    uploadFile,
}