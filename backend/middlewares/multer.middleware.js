const multer = require("multer");

const {
  CloudinaryStorage,
} = require("multer-storage-cloudinary");

const cloudinary = require("../utils/cloudinary");

const storage = new CloudinaryStorage({
  cloudinary,

  params: async (req, file) => {
    return {
      folder: "college-management",

      resource_type: "image",

      format: file.mimetype.split("/")[1],

      public_id:
        Date.now() +
        "-" +
        file.originalname.split(".")[0],
    };
  },
});

const upload = multer({
  storage,
});

module.exports = upload;