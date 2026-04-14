const express = require("express");
const router = express.Router();
const { registerUser } = require("../controllers/authController");
/**
 * @swagger
 * /api/v1/auth/register:
 *   post:
 *     summary: Register a new user
 *     responses:
 *       201:
 *         description: User registered
 */
/**
 * @swagger
 * /api/v1/auth/login:
 *   post:
 *     summary: Login user
 *     responses:
 *       200:
 *         description: Login successful
 */

router.post("/register", registerUser);

module.exports = router;

const { loginUser } = require("../controllers/authController");

router.post("/login", loginUser);