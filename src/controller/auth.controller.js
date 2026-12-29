const userModel = require("../models/user.models");
const bcrypt = require("bcryptjs")
const jwt = require ("jsonwebtoken")


/**
 * @name registerUserController
 * @description Register a new user
 * @access Public
 */
async function registerUserController(req, res){
    const { username, email, password} = req.body

    if (!username || !email || !password) {
        return res.status(400).json({
            message: "please provide username, email and password "
        })
    }
    const isUserAlreadyExist = await userModel.findOne({
        $or:[{ username }, { email }]
    })
    if(isUserAlreadyExist){
        return res.status(400).json({
            message : "Account already exist with this email adress or username"
        })
    }
    const hash = await bcrypt.hash(password, 10)
    const user = await userModel.create({
        username,
        email,
        password: hash
    })

    const token = jwt.sign(
        {id: user._id, username: user.username},
        process.env.JWT_SECRET,
        {expiresIn: "1d"}
    )
    res.cookie("token", token)

    res.status(201).json({
        message : "user registerd succesfully",
        user:{
            id: user._id,
            username: user.username,
            email: user.email
        }
        
    })
}


async function loginUserController(req, res){

    const {email, password } = req.body

    const user = await userModel.findOne({email})

    if (!user){
        return res.status(400).json({
            message: "Invalid email or passworrd"

        })
    }
    const isPasswordValid = bcrypt.compare(password,user.password)
    if(!isPasswordValid){
        return res.status(400).json({
            message: "Invalid email or passworrd"

        })
    }
    const token = jwt.sign(
        {id: user._id, username: user.username},
        process.env.JWT_SECRET,
        {expiresIn: "1d"}
    )

    res.cookie("token", token)

    res.status(200).json({
        message : "user loggedin succesfully",
        user:{
            id: user._id,
            username: user.username,
            email: user.email
        }
        
    })
}

module.exports = {
    registerUserController,
    loginUserController
}