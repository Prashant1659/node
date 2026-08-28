import jwt from "jsonwebtoken";
import { generateAccessToken } from "../utils/jwt.js";
import User from "../models/user.models.js";
import {addUser, userExists, hashedPassword, findUserByEmail,} from '../services/auth.service.js';
import { redisClient } from "../config/redis.js";
import asyncHandler from "../utils/AsyncHandler.js";
import { ApiResponse } from "../utils/ApiResponse.js";

const refreshAccessToken = asyncHandler(async (req, res, next) =>{
 
        const { refreshToken } = req.cookies;
        if(refreshToken === undefined){
            return res.status(401).json({
                message: "Unauthenticated"
            })
        }

        const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
        
        const tokenAvailable = await redisClient.get(`refresh:${decoded.jti}`);
        
        if(tokenAvailable === null){
            return res.status(401).json(
                {
                    message: "Invalid or Revoked Refresh Token"
                }
            )
        };

        await redisClient.del(`refresh:${decoded.jti}`);
        
        const user = await User.findById(decoded.userId);
        
        if(!user){
            return res.status(401).json({
                message: "Unauthenticated"
            });
        }
        
        const accessToken = generateAccessToken(user);
        
        const {token: newRefreshToken, jti:newJti} = generateRefreshToken(user);

        await redisClient.set(
            `refresh:${newJti}`, 
            user._id.toString(),
            {EX: 30*24*60*60}
        );
        
        res.cookie("refreshToken",newRefreshToken,{
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 30 * 24 * 60 * 60 * 1000
        })
        return res.status(200).json(
            new ApiResponse(200, "Access TOken Refreshed", token=accessToken)
        )
    }
)

const registerUser = asyncHandler(async (req, res, next) => {

        const {name, email, password} = req.body;
        if(!name || !email || !password){
            return res.status(400).json({
                message: "Fields can't be empty"
            });
        }
    
        const alreadyUser = await userExists(email);
    
        if(alreadyUser){
            return res.status(409).json({
                message: "Email already used, try using other email..."
            });
        };

        const hashedpass = await hashedPassword(password);
    
        const newUser = await addUser(name, email, hashedpass);
        
        return res.status(201).json(
        new ApiResponse(201, "User Created Successfully",{
                id: newUser._id,
                name: newUser.name,
                email: newUser.email
            } 
        )
    )
})

const loginUser = asyncHandler (async (req, res, next) => {

        const {email, password} = req.body;

        if(email === undefined || password === undefined){
            return res.status(400).json({
                message : "email and password are required"
            });
        }

        const user = await findUserByEmail(email.trim().toLowerCase());

        if( user === null ){
            return res.status(401).json({
                message: "Incorrect email or password"
            });
        }

        const isPassCorrect = await bcrypt.compare( password, user.password);
        if(!isPassCorrect){
            return res.status(401).json(
                {
                    message: "Email or password is wrong"
                }
            );
        }
        
        const accessToken = generateAccessToken(user);
        const { token:refreshToken, jti } = generateRefreshToken(user);
        await redisClient.set(`refresh:${jti}`, user._id,{EX: 30*24*60*60});
        res.cookie('refreshToken', refreshToken,{
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 30 * 24 * 60 * 60 * 1000
        })
        return res.status(200).json({
            message : "login successfully",
            token : accessToken
        });
})

const logoutUser = asyncHandler(async (req, res, next) => {

        const {refreshToken} = req.cookies;

        if(!refreshToken){
            res.status(200).json({
                message: "User already logged out"
            });
        }
        const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
        await redisClient.del(`refresh:${decoded.jti}`);
        res.clearCookie("refreshToken",{
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite:"strict"
        });

        return res.status(200).json(
            {
                message: "Logout successfully"
            }
        )
})

export {
    refreshAccessToken,
    registerUser,
    loginUser,
    logoutUser
}