import User from "../models/user.models.js";
import bcrypt from 'bcrypt';



const getAllUsersService = async(page, limit, filter, sort) => {
    const totalRecords = await User.countDocuments(filter);
    const totalPages = Math.ceil(totalRecords/limit);
    if(sort === undefined){
        sort = "_id"
    }
    const sortOrder = sort[0] === '-' ? -1 : 1;
    const sortField = sort[0] === '-' ? sort.slice(1) : sort;
    const userSort = {
        [sortField] : sortOrder
    };
    const skip = (page - 1) * limit;
    const users = await User
                    .find(filter)
                    .sort(userSort)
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