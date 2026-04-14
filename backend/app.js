const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const cors = require("cors");

// ✅ Swagger imports
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./config/swagger");

dotenv.config();
connectDB();

const app = express();   // ✅ FIRST create app

app.use(cors());
app.use(express.json());

// ✅ THEN use swagger
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// your routes below
const authRoutes = require("./routes/authRoutes");
const taskRoutes = require("./routes/taskRoutes");

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/tasks", taskRoutes);

module.exports = app;