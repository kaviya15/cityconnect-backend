const multer = require("multer");
const s3 = require("../config/aws/s3_bucket"); // Import AWS S3 configuration
const { v4: uuidv4 } = require("uuid");
const fs = require("fs");
const path = require("path");
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    console.log("file", file);
    const uploadPath = "uploads"; // Specify your local directory
    if (!fs.existsSync(uploadPath)) {
      fs.mkdirSync(uploadPath, { recursive: true });
    }
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const fileName = `${uuidv4()}_${file.originalname}`;
    cb(null, fileName);
  },
});
const upload = multer({ storage: storage });

// Middleware to upload file to AWS S3 after saving to disk

const uploadToS3 = async (req, res, next) => {
  try {
    if (!req.files || req.files.length === 0) {
      return next();
    }

    const uploadedUrls = [];

    for (const file of req.files) {
      const localPath = path.join(__dirname, "../../uploads", file.filename);

      const params = {
        Bucket: process.env.S3_BUCKET_NAME,
        Key: file.filename, // or `${uuidv4()}_${file.originalname}`
        Body: fs.createReadStream(localPath),
        ContentType: file.mimetype,
        ACL: "bucket-owner-full-control",
      };

      // Upload to S3
      const data = await s3.upload(params).promise();

      uploadedUrls.push(data.Location);

      // Delete local file
      fs.unlinkSync(localPath);
    }
    console.log("uploaded urls", uploadedUrls, req.files);
    // Attach URLs to req.body so controller can save them
    req.body.mediaUrls = uploadedUrls;

    next();
  } catch (err) {
    console.error("Error uploading to S3:", err);
    res.status(500).json({ error: "Error uploading files" });
  }
};

module.exports = { upload, uploadToS3 };
