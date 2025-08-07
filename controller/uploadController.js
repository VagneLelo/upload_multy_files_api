const Image = require("../models/Image");
const { uploadToSupabase } = require("../services/supabaseService");
const multer = require("multer");
const upload = multer();

const uploadImages = async (req, res) => {
  try {
    const files = req.files;
    const uploadedUrls = [];

    for (const file of files) {
      const filePath = `images/${Date.now()}_${file.originalname}`;
      const publicURL = await uploadToSupabase(
        process.env.BUCKET_NAME,
        filePath,
        file
      );
      uploadedUrls.push(publicURL);
    }

    const image = new Image({ urls: uploadedUrls });
    await image.save();

    return res
      .status(200)
      .json({ message: "Upload successful", urls: uploadedUrls });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

module.exports = { uploadImages };
