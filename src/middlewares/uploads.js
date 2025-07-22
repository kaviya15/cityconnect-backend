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
const uploadToS3 = (req, res, next) => {
  console.log("rew", req.file);
  if (!req.file) {
    return next();
  }

  // Local path where file is stored
  const localPath = path.join(__dirname, "../../uploads", req.file.filename);
  console.log("__dirname", __dirname);
  // S3 upload parameters
  const params = {
    Bucket: process.env.S3_BUCKET_NAME,
    Key: req.file.filename, // You can use UUIDs or the original filename
    Body: fs.createReadStream(localPath), // Upload the file to S3
    ContentType: req.file.mimetype,
    ACL: "bucket-owner-full-control", // Make it publicly readable
  };

  // Upload to S3
  s3.upload(params, (err, data) => {
    if (err) {
      console.error("Error uploading to S3:", err);
      return res.status(500).json({ error: "Error uploading file" });
    }
    console.log("Daata", data);
    // If successful, save the S3 URL and continue
    req.body.coverImageUrl = data.Location;
    // Delete the file from local disk after upload (optional)
    fs.unlinkSync(localPath);

    next();
  });
};

module.exports = { upload, uploadToS3 };
