const mongoose = require ("mongoose")

const blacklistTokenSchema = new mongoose.Schema({
    token:{
        type : String,
        require: [true, "token is require to be added in blacklist"]
    }
},{
    timestamps: true
})

const tokenBlcklistModel = mongoose.model("blacklistToken",blacklistTokenSchema)
module.exports 