import {  getAllUsersService, findUserById, updateUserService, deleteUserService } from '../services/user.service.js';
import { generateAccessToken, generateRefreshToken } from '../utils/jwt.js';
import ApiError from '../utils/ApiError.js';
import asyncHandler from '../utils/AsyncHandler.js';


const getAllUsers = asyncHandler(async (req, res) => {
    
    const {limit, page, role, name} = req.validatedQuery;
    const filter = {};

    if(role !== undefined){
        filter.role = role;
    }
    if(name !== undefined ){
        filter.name = {
            $regex : name,
            $options: "i" 
        };
    }
    const result = await getAllUsersService( page, limit, filter );

    if(result.users.length === 0){
        return res.status(200).json({
            message: "No users found",
            users : result.users
        });
    };

    return res.status(200).json({
        message : "Users found",
        users : result.users
    });
})

const getUserById = asyncHandler(async (req, res, next) => {
 
        const { id } = req.params;
    
        if(!id ){
            throw new ApiError(400, "Bad request, kindly fill all the requiref fields");
        }
        const user = await findUserById(id);

        if( user === null){
            throw new ApiError(404, "User not found!!");
        };
    
        return res.status(200).json({
            message : "User found",
            user : {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });
})

const updateUser = asyncHandler(async (req, res, next) => {

        const id = req.params.id;
        const {name, email} = req.body;
        if(name === undefined && !email === undefined ){
            return res.status(400).json({
                message: "Need atleadt one field to update"
            });
        }

        const updateObj = {};
    
        if(name !== undefined){
            updateObj.name = name;
        }
        if(email !== undefined){
            updateObj.email = email;
        }

        const updatedUser = await updateUserService(id, updateObj);
        
        if(updatedUser === null){
            return res.status(404).json({
                message: "User not found"
            });
        }

        return res.status(200).json({
            message: "User updated",
            user: {
                id: updatedUser._id,
                name: updatedUser.name,
                email: updatedUser.email,
                role: updatedUser.role
            }
        })
        
})

const deleteUser = asyncHandler(async ( req, res, next ) => {

        const id = req.params.id;
        const deletedUser = await deleteUserService(id);
        
        if( deletedUser === null ){
            return res.status(404).json({
                message: "User not found"
            })
        }
    
        return res.status(200).json({
            message: "User deleted successfully",
            deletedUser
        });
})


export {
    getAllUsers,
    getUserById,
    updateUser,
    deleteUser
};