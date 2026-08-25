const {oauth2client}  = require("../utils/googleConfig")
const axios = require("axios")
const authModel = require("../models/auth.model");
const jwt = require("jsonwebtoken")

async function googleAuth(req,res){

try {

    // Recieved the code  from front-end
        const { code } = req.query;
        

        // Sending the code back to for auth
        const googleRes = await oauth2client.getToken(code);

        // This tells the Oauth2 client about the associated tokens
        oauth2client.setCredentials(googleRes.tokens);

        // Sending request to verify the user
        const userRes = await axios.get(
          `https://www.googleapis.com/oauth2/v1/userinfo?alt=json&access_token=${googleRes.tokens.access_token}`,
        );


        // Then the user's data
        const { email, name, picture } = userRes.data;

        // Then finding the user in database
        let user = await authModel.findOne({
            email
        });

        // If not present create the user
        if (!user) {
          user = await authModel.create({
            name,
            email,
            image: picture,
          });
        }

        // Now creating a jwt Token for the user
        const { _id } = user;
        const token = jwt.sign(
          {
            _id,
            email,
          },
          process.env.JWT_SECRET,
        );

        return res.status(200).json({
          message: "user created successfully",
          token,
          user

        });
} catch (error) {
    console.log(error)
    res.status(500).json({
        message:"Internal server error"
    })
}

}


module.exports= {googleAuth}