const streamifier = require("streamifier");
const cloudinary = require("../config/cloudinary");

const uploadBuffer = (fileBuffer, folder, filename) =>
  new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      { folder, public_id: filename },
      (error, result) => {
        if (error) return reject(error);
        resolve(result.secure_url);
      }
    );

    streamifier.createReadStream(fileBuffer).pipe(uploadStream);
  });

module.exports = uploadBuffer;