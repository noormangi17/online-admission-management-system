const multer = require("multer");
const path = require("path");
const fs = require("fs");

// Base uploads directory relative to backend root
const uploadsDir = path.join(__dirname, "..", "uploads");

// Upload subfolders
const folders = {
  profilePhoto: path.join(uploadsDir, "photos"),
  marksheet10: path.join(uploadsDir, "marksheets"),
  marksheet12: path.join(uploadsDir, "marksheets"),
  idProof: path.join(uploadsDir, "idproofs"),
};

// Create folders if they don't exist
Object.values(folders).forEach((folder) => {
  if (!fs.existsSync(folder)) {
    fs.mkdirSync(folder, { recursive: true });
  }
});

// Storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const targetFolder = folders[file.fieldname] || uploadsDir;
    if (!fs.existsSync(targetFolder)) {
      fs.mkdirSync(targetFolder, { recursive: true });
    }
    cb(null, targetFolder);
  },

  filename: (req, file, cb) => {
    const uniqueName =
      Date.now() +
      "-" +
      Math.round(Math.random() * 1e9) +
      path.extname(file.originalname);

    cb(null, `${file.fieldname}-${uniqueName}`);
  },
});

// File Filter
const fileFilter = (req, file, cb) => {
  const allowedExtensions = [".jpg", ".jpeg", ".png", ".pdf"];
  const ext = path.extname(file.originalname).toLowerCase();

  if (allowedExtensions.includes(ext)) {
    return cb(null, true);
  }

  return cb(new Error("Only JPG, JPEG, PNG and PDF files are allowed"));
};

// Multer Upload
const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5 MB
  },
});

// Multiple files upload
exports.applicationUpload = upload.fields([
  {
    name: "profilePhoto",
    maxCount: 1,
  },
  {
    name: "marksheet10",
    maxCount: 1,
  },
  {
    name: "marksheet12",
    maxCount: 1,
  },
  {
    name: "idProof",
    maxCount: 1,
  },
]);

// Single file upload
exports.singleUpload = (fieldName) => upload.single(fieldName);