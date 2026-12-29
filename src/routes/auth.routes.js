const express = require ('express')
const authController = require("../controller/auth.controller")

const authRouter = express.Router()

/**
 * @route  POST/api/auth/register
 * @description register a new user 
 * @access public
 */
authRouter.post("/register",authController.registerUserController)

/**
 * @route  POST/api/auth/login
 * @description login user with email and password 
 * @access public
 */

authRouter.post("/login", authController.loginUserController )

module.exports = authRouter   