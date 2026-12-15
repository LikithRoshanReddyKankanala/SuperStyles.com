// const bcrypt = require("bcryptjs");
// const jwt = require("jsonwebtoken");
// const User = require("../../models/User")


// //register
// const registerUser = async (req, res) => {
//     const { userName, email, password } = req.body;

//     try {

//         const checkuser = await User.findOne({email: email.trim().toLowerCase()});
//         if(checkuser) return res.json({success : false, message : 'user Already exists with the same email! Please try again '})

//         const hashPassword =  await bcrypt.hash(password, 12);
//         const newUser = new User({
//             userName,
//             email: email.trim().toLowerCase(), 
//             password: hashPassword, 
//         });

//         await newUser.save();
//         res.status(200).json({
//             success: true,
//             message: "registration successful",
//         });

//     } catch (e) {
//         console.log("Registration Error:", e);
//         res.status(500).json({
//             success: false,
//             message: "some error occured",
//         });
//     }
// };


// //LOGIN
// const loginUser = async (req, res) => {
//     const { email, password } = req.body;

//     try {
//         const checkUser = await User.findOne({ email: email.trim().toLowerCase() });
//         if(!checkUser) return res.json({
//             success : false,
//             message : "User doesn't exists! Please register first"
//         }) ;  

//         const checkPasswordMatch = await bcrypt.compare(password, checkUser.password);
//         if(!checkPasswordMatch) {return res.json({
//             success : false,
//             message : "incorrect Password1 Please try again",
//         })};

//         const token = jwt.sign({
//             id : checkUser._id, 
//             role : checkUser.role,
//              email : checkUser.email ,
//              userName: checkUser.userName,  
//         }, 
//         'CLIENT_SECRET_KEY',
//         {expiresIn : '60m'}
//     );

//         res.cookie('token', token, {httpOnly: true, secure : false}).json({
//             success: true,
//             message : 'Logged in successfully',
//             user : { 
//             email: checkUser.email,
//             role: checkUser.role,
//             id: checkUser._id,
//             userName: checkUser.userName,
//          },
//         });

//     } catch (e) {
//         console.log(e);
//         res.status(500).json({
//             success: false,
//             message: "some error occured",
//         });
//     }
// };


// //logout
// const logoutUser = (req, res) => {
//     res.clearCookie("token").json({
//         success: true,
//         message: "Logged out successfully",
//     });
// }


// //auth middleware
// const authMiddleware = async(req,res,next) => {
//     const token = req.cookies.token;
//     if(!token) return res.status(401).json({
//         success : false,
//         message : 'Unauthorised user!'
//     })

//     try {
//         const decoded = jwt.verify(token, 'CLIENT_SECRET_KEY');
//         req.user= decoded;
//         next();
//     } catch(error){
//          res.status(401).json({
//             success : false,
//             message : 'Unauthorised user!'
//          });
//     }
     
// };

// module.exports = { registerUser, loginUser, logoutUser, authMiddleware  };  

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../../models/User");

// REGISTER
const registerUser = async (req, res) => {
    const { userName, email, password } = req.body;

    try {
        if (!email) {
            return res.status(400).json({ success: false, message: "Email is required" });
        }

        const checkuser = await User.findOne({ email: email.trim().toLowerCase() });
        if (checkuser) {
            return res.json({ success: false, message: 'user Already exists with the same email! Please try again ' });
        }

        const hashPassword = await bcrypt.hash(password, 12);
        const newUser = new User({
            userName,
            email: email.trim().toLowerCase(), 
            password: hashPassword, 
        });

        await newUser.save();
        return res.status(200).json({
            success: true,
            message: "registration successful",
        });

    } catch (e) {
        console.log("Registration Error:", e);
        return res.status(500).json({
            success: false,
            message: "some error occured",
        });
    }
};

// LOGIN
const loginUser = async (req, res) => {
    const { email, password } = req.body;

    try {
        if (!email) {
            return res.status(400).json({ success: false, message: "Email is required" });
        }

        const normalizedEmail = email.trim().toLowerCase();
        console.log("=================================");
        console.log("LOGIN REQUEST");
        console.log("Original email:", JSON.stringify(email));
        console.log("Normalized email:", JSON.stringify(normalizedEmail));


        const checkUser = await User.findOne({ email: normalizedEmail });
        console.log("USER FOUND:", checkUser ? "YES" : "NO");
        console.log("USER DATA:", checkUser);

        if (!checkUser) {
            return res.json({
                success: false,
                message: "User doesn't exists! Please register first"
            });
        }  

        const checkPasswordMatch = await bcrypt.compare(password, checkUser.password);

        if (!checkPasswordMatch) {
            return res.json({
                success: false,
                message: "incorrect Password Please try again",
            });
        }

        const token = jwt.sign({
            id: checkUser._id, 
            role: checkUser.role,
            email: checkUser.email,
            userName: checkUser.userName,  
        }, 
        'CLIENT_SECRET_KEY',
        { expiresIn: '30m' }
        );

        //  FIXED: Added sameSite: 'lax' and maxAge parameters for local multi-port stability
        return res.cookie('token', token, {
            httpOnly: true, 
            secure: false, // Must remain false for HTTP localhost
            sameSite: 'lax', // Permits cookie sharing between ports 5173 and 5000
            maxAge: 60 * 60 * 1000 // 60 minutes session lifecycle tracking
        }).json({
            success: true,
            message: 'Logged in successfully',
            user: { 
                email: checkUser.email,
                role: checkUser.role,
                id: checkUser._id,
                userName: checkUser.userName,
            },
        });

    } catch (e) {
        console.log("Login Error:", e);
        
        return res.status(500).json({
            success: false,
            message: "some error occured",
        });
    }
};

// LOGOUT
const logoutUser = (req, res) => {
    //  FIXED: Added matching cookie attributes to clear out active tracking definitions
    return res.clearCookie("token", {
        httpOnly: true,
        secure: false,
        sameSite: 'lax'
    }).json({
        success: true,
        message: "Logged out successfully",
    });
};

// AUTH MIDDLEWARE
const authMiddleware = async (req, res, next) => {
    const token = req.cookies.token;
    if (!token) {
        return res.status(401).json({
            success: false,
            message: 'Unauthorised user!'
        });
    }

    try {
        const decoded = jwt.verify(token, 'CLIENT_SECRET_KEY');
        req.user = decoded;
        return next();
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: 'Unauthorised user!'
        });
    }
};

module.exports = { registerUser, loginUser, logoutUser, authMiddleware };
