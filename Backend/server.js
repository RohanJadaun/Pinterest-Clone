require("dotenv").config();

const cors = require("cors");

const express = require("express");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const pinRoutes = require("./routes/pinRoutes");

const app = express();





// Middleware
app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/pins", pinRoutes);



// Database Connection
connectDB();


// Test Route
app.get("/", (req, res) => {
  res.send("<h1>Pinterest Clone API Running</h1>");  
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});