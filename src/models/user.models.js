const mongoose = require ("monngoose")


const userSchema  = new mongoose.Schema({
    username:{
        type: String,
        unique: [true, "username already taken"],
        require: true,
    },
    email: {
        type : String,
        unique: [true, "Account already exist with this email adress"],
        require: true,
    },
    password:{
        type : String,
        require : true,
    }
})

const userModel = mongoose.model("user", userSchema)

module.exports = userModel
