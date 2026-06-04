const express = require("express");


const router = express.Router();

const { createPin, getPins, getPinById, deletePin, updatePin, uploadImage } = require("../controller/pinController");
const { protect } = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");





router.post("/", protect, createPin);
router.get("/", getPins);
router.get("/:id", getPinById);
router.delete("/:id", protect, deletePin);
router.put("/:id", protect, updatePin);

router.post("/upload", protect, upload.single("image"), uploadImage);



module.exports = router;