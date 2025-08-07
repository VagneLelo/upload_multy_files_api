const express = require('express');
const { uploadImages } = require('../controller/uploadController');
const multer = require('multer');
const upload = multer();

const router = express.Router();

router.post('/upload', upload.array('files'), uploadImages);

module.exports = router;
