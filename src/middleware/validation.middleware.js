import ApiError from "../utils/ApiError.js";

const validateSchema = (schema) => {
    return (req,res,next)=>{
        const result = schema.safeParse(req.query);
        if(result.success === false){
            throw new ApiError(400,result.error.message);
        }
        req.validatedQuery = result.data;
        next();
    }
}

export {
    validateSchema
}