const asyncHandler = (requestfn)=>{
    return (req,res, next)=>{
        requestfn(req,res,next).catch(err => next(err))
    };
} 

export default asyncHandler;