const jwt =   require("jsonwebtoken");

const generateTokens = (user) => {
    const accessToken = jwt.sign(
        {
            sub: user._id.toString(),
            role: user.role
        },
        process.env.ACCESS_TOKEN_SECRET,
        {
            expiresIn: "15m",
            algorithm: "HS256"
            
        }

    );

    const refreshToken = jwt.sign(
         {
            sub: user._id.toString()
        },
        process.env.REFRESH_TOKEN_SECRET,
        {
            expiresIn: "7d",
            algorithm: "HS256"
        }
    );
    

    return{
        accessToken,
        refreshToken
    };
};

module.exports = generateTokens;
