const Pin = require("../models/Pin");
const cloudinary = require("../config/cloudinary");
const streamifier = require("streamifier");





const createPin = async (req, res) => {
  try {
    const { title, imageUrl, description } = req.body;

    const pin = await Pin.create({
      title,
      imageUrl,
      description,
      createdBy: req.user._id,
    });

    res.status(201).json({
      message: "Pin created successfully",
      pin,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// to get all pins 
const getPins = async (req, res) => {
  try {
    const pins = await Pin.find().populate(
        "createdBy",
        "username email profilePic"
    );

    res.json(pins);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// to get pin by id(specified user)
const getPinById = async (req, res) => {
  try {
    const pin = await Pin.findById(req.params.id).populate(
      "createdBy",
      "username email profilePic"
    );

    if (!pin) {
      return res.status(404).json({
        message: "Pin not found",
      });
    }

    res.json(pin);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// delete pin by id
const deletePin = async (req, res) => {
  try {
    const pin = await Pin.findById(req.params.id);

    if (!pin) {
      return res.status(404).json({
        message: "Pin not found",
      });
    }

    if (pin.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "Not authorized to delete this pin",
      });
    }

    await pin.deleteOne();

    res.json({
      message: "Pin deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// update the existing pin
const updatePin = async (req, res) => {
  try {
    const { title, imageUrl, description } = req.body;

    const pin = await Pin.findById(req.params.id);

    if (!pin) {
      return res.status(404).json({
        message: "Pin not found",
      });
    }

    if (pin.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "Not authorized to update this pin",
      });
    }

    pin.title = title || pin.title;
    pin.imageUrl = imageUrl || pin.imageUrl;
    pin.description = description || pin.description;

    const updatedPin = await pin.save();

    res.json({
      message: "Pin updated successfully",
      pin: updatedPin,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// image upload function 
const uploadImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        message: "No image uploaded",
      });
    }

    const uploadStream = cloudinary.uploader.upload_stream(
      { folder: "pinterest-clone" },
      (error, result) => {
        if (error) {
          return res.status(500).json({
            message: error.message,
          });
        }

        res.json({
          message: "Image uploaded successfully",
          imageUrl: result.secure_url,
        });
      }
    );

    streamifier.createReadStream(req.file.buffer).pipe(uploadStream);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = { createPin, getPins , getPinById, deletePin , updatePin, uploadImage };