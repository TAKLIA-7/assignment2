const jwt = require("jsonwebtoken");



module.exports = (req,res,next) => {

    const token =
    req.header("Authorization");



    if(!token){

        return res.json({
            message:"No Token"
        });
    }



    try{

        const verified = jwt.verify(

            token,

            "assignment2"
        );



        req.user = verified;

        next();

    }

    catch(error){

        res.json({
            message:"Invalid Token"
        });
    }
};