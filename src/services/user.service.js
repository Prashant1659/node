import User from "../models/user.models.js";
import bcrypt from 'bcrypt';



const getAllUsersService = async(page, limit, filter) => {
    const totalRecords = await User.countDocuments(filter);
    const totalPages = Math.ceil(totatRecords/limit);
    const skip = (page - 1) * limit;
    const users = await User
                    .find(filter)
                    .sort({_id : 1})
                    .skip(skip)
                    .limit(limit);
    return {
        page,
        limit,
        users,
        totalPages,
        totalRecords
    };
}
const findUserById = async (id) => {
    const user = await User.findById(id);
    return user;
}


const updateUserService = async (id, updates) => {
    

    return await User.findByIdAndUpdate(
        id, 
        updates, 
        {
            new: true, 
            runValidators: true
        }
    );
}

const deleteUserService = async (id) => {
    return await User.findByIdAndDelete(id);
    
}



export {
    getAllUsersService,
    findUserById,
    updateUserService,
    deleteUserService,
}