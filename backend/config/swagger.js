const swaggerJsdoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Backend API",
      version: "1.0.0",
      description: "API for Auth & Tasks"
    },
    servers: [
      { url: "http://localhost:5000" }
    ]
  },
  apis: ["./routes/*.js"]
};

module.exports = swaggerJsdoc(options);