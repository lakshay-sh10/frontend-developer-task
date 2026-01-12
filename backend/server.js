const express = require("express");
const cors = require("cors");
require("dotenv").config();


const connectDB = require("./config/db");


const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/api/auth", require("./routes/auth"));
app.use("/api/profile", require("./routes/profile"));
app.use("/api/tasks", require("./routes/tasks"));



// Test route
app.get("/", (req, res) => {
  res.send("Backend server is running!");
});


// Start server
connectDB();

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

