const path = require('path');
const cloudinary = require('../config/cloudinary');
const fs = require('fs');

const uploadFileToCloud = async (file) => {
  if (!file) return '';

  if (process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_API_KEY && process.env.CLOUDINARY_API_SECRET) {
    try {
      const ext = path.extname(file.originalname || file.path).toLowerCase();
      const isPdf = ext === '.pdf' || file.mimetype === 'application/pdf';

      let result;
      if (isPdf) {
        try {
          result = await cloudinary.uploader.upload(file.path, {
            folder: 'admission_system_uploads',
            resource_type: 'raw',
            use_filename: true,
            unique_filename: true,
          });
        } catch (rawErr) {
          console.warn('Raw PDF upload fallback:', rawErr.message);
          result = await cloudinary.uploader.upload(file.path, {
            folder: 'admission_system_uploads',
            resource_type: 'image',
            format: 'jpg',
          });
        }
      } else {
        result = await cloudinary.uploader.upload(file.path, {
          folder: 'admission_system_uploads',
          resource_type: 'image',
        });
      }

      // Clean up temporary local file if present
      try {
        if (fs.existsSync(file.path)) {
          fs.unlinkSync(file.path);
        }
      } catch (e) {}

      return result?.secure_url || '';
    } catch (err) {
      console.error('Cloudinary upload error:', err.message);
    }
  }

  // Fallback to local relative path
  const normalized = file.path.replace(/\\/g, '/');
  const index = normalized.indexOf('uploads/');
  if (index !== -1) {
    return '/' + normalized.substring(index);
  }
  return '/' + (normalized.startsWith('/') ? normalized.substring(1) : normalized);
};

module.exports = { uploadFileToCloud };
