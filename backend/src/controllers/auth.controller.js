const userModel = require("../models/user.model")

const bcrypt = require("bcryptjs")

const jwt = require("jsonwebtoken")

/**
 * @name registerUserController
 * @description register a new user, expects username, email aand password
 * @access Public
 */

async function registerUserController(req, res){
    const { username , email , password} = req.body

    if(!username || !email || !password){

        return res.status(400).json({
            message: "Please provide username, email and password"
        })
    }

    const isUserAlreadyExists = await userModel.findOne({

        /*Either username or email*/

        $or: [{ username }, { email }]
    })

    /* If the user already exists */

    if(isUserAlreadyExists){
        return res.status(400).json({
            message: "Account already exists with this email address or username"
        })
    }

    /* Trying for hashing */

    const hash = await userModel.create(password, 10)

    /* Created a user */


    const user = await userModel.create({
        username,
        email,
        password: hash
    })

    /* Created a token for that same user */


    const token = jwt.sign(
        { id: user._id, username: user.username },
        process.env.JWT_SECRET,
        {expiresIn: "1d"}
    )


    /*  Setting token to the cookie */

    res.cookie("token",token)


/* HTTP status code 201 means Created.*/

    res.status(201).json({
        message: "User registered succesfully",
        user: {
            id: user._id,
            username: user.username,
            email: user.email    
        }
    })


}


/**
 * @name loginUserController
 * @descrition login an user , expects email and password in the request body
 * @access Public 
 */

async function loginUserController(req,res){

    //colecting email and password from the user
    const{email , password} = req.body

    //Now we will check wether any user exists or not with that email account
    const user = await userModel.findone("email")


    //if the User does not exist 
    if(!user){

        return res.status(400).json({
            message: "Invalid email or password"
        })

    }

    //time for checking the password 
    const isPasswordValid = await bcrypt.compare(password, user.password)

    //FOR INCORRECT PASSWORD
    if(!isPasswordValid){
        return res.status(404).json({
            message: "Invalid email or password",
        })
    }

    //CREATING A TOKEN AGAIN
    const token = jwt.sign(
            {id: user._id, username: user.username},
            process.env.JWT_SECRET,
            {expiresIn:"1d"}
    )


    res.cookie("token",token)
    res.status(200).json({
        message: "User loggedIn Successfully.",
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