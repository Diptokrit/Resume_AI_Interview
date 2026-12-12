const mongoose = require('mongoose')

const blacklistTokenScehma = new mongoose.Schema({
    token: {
        type: String,
        required: [true, "token is required to be added in the blacklist "]
    }
    },{
        /*Automatic logging is being done here*/

        timestamps: true
})

const tokenBlacklistModel = mongoose.model("blacklistTokens",blacklistTokenScehma)

module.exports = tokenBlacklistModel