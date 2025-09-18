const express = require("express");
const dotenv = require("dotenv");

const connectMongo = require("./config/mongo");
const connectMySQL = require("./config/mysql");

const departmentRoutes = require("./routes/departmentRoutes");
const companyRoutes = require("./routes/companyRoutes");
const authRoutes = require("./routes/authRoutes"); // new auth routes

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Connect databases
connectMongo();
connectMySQL();

// Middleware
app.use(express.json());

// Routes
app.use("/api", authRoutes);         
app.use("/api", departmentRoutes);        
app.use("/api", companyRoutes);           

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
