require('dotenv').config();
const supabase=require('../config/supabase')
const db = require('../db/uploadQueries')


async function uploadFile(req, res, next) {
    try {
        console.log(req.file);
        const userId = req.user.id;
        //check that this works
        const filePath = `/uploads/${req.file.filename}`;
        console.trace(filePath)
        console.trace(userId)
        //ADD TO DB
        await db.uploadFile(userId, filePath)
        //so you can update your profile pic state
        res.json('Pic uploaded')
    } catch (error) {
        next(error)
    } 

    //SUPABASE STUFF
    // try {
    //         const file = req.file;
    //         if (!file) {
    //             return res.status(400).send('No file uploaded.');
    //         }

    //         const { data, error } = await supabase.storage
    //             .from(process.env.SUPABASE_BUCKET_NAME) // Replace with your bucket name
    //             .upload(`public/${file.originalname}`, file.buffer, {
    //                 contentType: file.mimetype,
    //                 upsert: false // Set to true if you want to overwrite existing files
    //             });

    //         if (error) {
    //             console.error('Error uploading to Supabase:', error);
    //             return res.status(500).send('Failed to upload file to Supabase.');
    //         }

    //         // Get the public URL of the uploaded file
    //         const { data: publicUrlData } = supabase.storage
    //             .from(process.env.SUPABASE_BUCKET_NAME)
    //             .getPublicUrl(data.path);

    //         res.status(200).json({ message: 'File uploaded successfully', url: publicUrlData.publicUrl });

    //     } catch (error) {
    //         console.error('Server error:', error);
    //         res.status(500).send('Server error during file upload.');
    //     }
    // //save this file name to that user's profile pic
}

module.exports = {
    uploadFile,
}