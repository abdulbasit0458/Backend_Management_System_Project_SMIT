
const User = require("../Models/user.js");
const { singupSchema } = require("../validators/validate.js");

const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const { sendEmail } = require("../Services/authService.js");
const generateTokens = require("../utils/generateTokens.js");

// 1. Hash refresh token
const hashToken = (token) => {
    return crypto
        .createHash("sha256")
        .update(token)
        .digest("hex");
};

// 2. Set refresh token cookie
const setRefreshCookie = (res, token) => {
    res.cookie("refreshToken", token, {
        httpOnly: true,
        maxAge: 7 * 24 * 60 * 60 * 1000,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
    });
};

// 3. Clear refresh token cookie
const clearRefreshCookie = (res) => {
    res.clearCookie("refreshToken", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
    });
};

// 4. Remove sensitive fields before sending user
const safeUser = (user) => {
    const userObject = user.toObject();

    delete userObject.password;
    delete userObject.refreshToken;
    delete userObject.refreshTokenHash;

    return userObject;
};


// ================= SIGNUP =================

const signup = async (req, res, next) => {
    try {
        const { name, email, password, role } = req.body;

        const { error, value } = singupSchema.validate({
            name,
            email,
            password,
        });

        if (error) {
            return res.status(400).json({
                error: error.details[0].message,
            });
        }

        const user = await User.findOne({
            email: value.email,
        });

        if (user) {
            return res.status(400).json({
                error: "Email already exists",
            });
        }

        const hashedPassword = await bcrypt.hash(
            value.password,
            10
        );

        const newUser = new User({
            name: value.name,
            email: value.email,
            password: hashedPassword,
            role: role,
        });

        await newUser.save();

        return res.status(201).json({
            message: "Signup successful",
            user: safeUser(newUser),
        });

    } catch (error) {
        next(error);
    }
};


// ================= LOGIN =================

const login = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({
                error: "Invalid email or password",
            });
        }

        const ifPasswordMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!ifPasswordMatch) {
            return res.status(400).json({
                error: "Invalid email or password",
            });
        }

        const { accessToken, refreshToken } = generateTokens(user);

        // Store HASHED refresh token
        user.refreshTokenHash = hashToken(refreshToken);

        await user.save();

        // Set refresh token in HTTP-only cookie
        setRefreshCookie(res, refreshToken);

        return res.status(200).json({
            message: "Login successful",
            user: safeUser(user),
            accessToken,
        });

    } catch (error) {
        next(error);
    }
};


// ================= REFRESH TOKEN =================

const refresh = async (req, res, next) => {
    try {
        const oldRefreshToken = req.cookies?.refreshToken;

        if (!oldRefreshToken) {
            return res.status(401).json({
                message: "Refresh token not found",
            });
        }

        let decoded;

        try {
            decoded = jwt.verify(
                oldRefreshToken,
                process.env.REFRESH_TOKEN_SECRET,
                {
                    algorithms: ["HS256"],
                }
            );

        } catch (error) {
            clearRefreshCookie(res);

            return res.status(401).json({
                message: "Invalid refresh token",
            });
        }

        const user = await User.findById(decoded.id)
            .select("+refreshTokenHash");

        if (!user || !user.refreshTokenHash) {
            clearRefreshCookie(res);

            return res.status(401).json({
                message: "Session expired, please login again",
            });
        }

        // Compare old token with stored hash
        const oldTokenHash = hashToken(oldRefreshToken);

        if (oldTokenHash !== user.refreshTokenHash) {
            clearRefreshCookie(res);

            return res.status(401).json({
                message: "Invalid refresh token or token already used",
            });
        }

        // Generate new tokens
        const { accessToken, refreshToken } = generateTokens(user);

        // Update stored refresh token hash
        user.refreshTokenHash = hashToken(refreshToken);

        await user.save();

        // Update cookie
        setRefreshCookie(res, refreshToken);

        return res.status(200).json({
            message: "Token refreshed successfully",
            accessToken,
        });

    } catch (error) {
        next(error);
    }
};


// ================= LOGOUT =================

const logout = async (req, res, next) => {
    try {
        const refreshToken = req.cookies?.refreshToken;

        if (refreshToken) {
            try {
                const decoded = jwt.verify(
                    refreshToken,
                    process.env.REFRESH_TOKEN_SECRET,
                    {
                        algorithms: ["HS256"],
                    }
                );

                await User.findByIdAndUpdate(
                    decoded.id,
                    {
                        $set: {
                            refreshTokenHash: null,
                        },
                    }
                );

            } catch (error) {
                // Invalid or expired token.
                // Cookie will still be cleared.
            }
        }

        clearRefreshCookie(res);

        return res.status(200).json({
            message: "Logout successful",
        });

    } catch (error) {
        next(error);
    }
};


const verifyEmail = async (req, res) => {
     const { email } = req.body;
    console.log("Email",email);
     try {

        //her comment
//          const user = await User.findOne({ email });

//             if (!user) {
//                 return res.status(404).json({message: "User not found"});
// }

//     const verificationToken = jwt.sign(
//         {sub: user._id},
//         process.env.ACCESS_TOKEN_SECRET,
//         {expiresIn: "1h"}
//     );
    //this comment


    await sendEmail(
        email,
        "Verify your email",
        process.env.SENDGRID_ONBOARDING_TEMPLATE_ID,
        {
            // verificationToken,
            name: "User Ahmed", // Replace with actual user name if available
        }
    );

    res.status(200).json({message: "Verification email sent"});
}
// catch (error) {
//     //console.error(error);
//    // res.status(500).json({message: "Internal server error"});
//     console.log(
//         "SendGrid Error:",
//         error.respone?.body || error.message
//     );
//     return res.status(500).json({
//         message: "internal server error",
//         error: error.respone?.body || error.message,
//     });
catch (error) {
    console.log("SendGrid Status:", error.code);

    console.log(
        "SendGrid Detailed Error:",
        JSON.stringify(error.response?.body, null, 2)
    );

    return res.status(500).json({
        message: "Internal server error",
        error: error.response?.body || error.message
    });

}};
// ================= EXPORTS =================

module.exports = {
    signup,
    login,
    refresh,
    logout,
    verifyEmail,
};
