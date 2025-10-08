require('./config/multer')
require('./config/supabase')
require('dotenv').config();

async function uploadFile(req, res) {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'No file uploaded.' });
        }

        const fileBuffer = req.file.buffer;
        const fileName = `${Date.now()}-${req.file.originalname}`; // Unique filename
        const bucketName = process.env.SUPABASE_BUCKET_NAME; // Replace with your Supabase bucket name

        const { data, error } = await supabase.storage
            .from(bucketName)
            .upload(fileName, fileBuffer, {
                contentType: req.file.mimetype,
                upsert: false, // Set to true to overwrite if file exists
            });

        if (error) {
            console.error('Supabase upload error:', error);
            return res.status(500).json({ message: 'Error uploading to Supabase.' });
        }

        res.status(200).json({ message: 'File uploaded successfully!', filePath: data.path });
    } catch (error) {
        console.error('Server error:', error);
        res.status(500).json({ message: 'Server error during upload.' });
    }
}

module.exports = {
    uploadFile,
}