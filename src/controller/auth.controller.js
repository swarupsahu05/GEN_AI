const userModel = require("./models/user.model")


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
}

module.exports = {
    registerUserController
}