import User from "../models/user.models.js";
import bcrypt from 'bcrypt';

const addUser = async (name, email, password) => {
    
    const user = await User.create({
        name,
        email,
        password
    })
    return user;
}

const userExists = async (userEmail) => {
    const user = await User.findOne({email: userEmail});
    return user !== null;
}

const hashedPassword = async (password) => {
    const hashedpass = await bcrypt.hash(password, 10);
    return hashedpass;
}

const findUserByEmail = async (email) => {
    return await User.findOne({email}).select("+password");
}


export {
    addUser,
    userExists,
    hashedPassword,
    findUserByEmail
}