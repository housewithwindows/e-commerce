const jwt = require('jsonwebtoken')
const catchAsync = require('../utils/catchAsync')



const dotenv = require('dotenv')
const AppError = require('../utils/appError')
const User = require('../models/user.model')
dotenv.config()

const protect = catchAsync(async(req,res,next) => {
    const token = req.cookies.lg

    if(!token){
        return next(new AppError('log in',401))
    }

    const decoded = jwt.verify(token,process.env.JWT_SECRET)
    const user = User.findById(decoded.id)
     
     if (!decoded) {
            return next(new AppError("incorrect token🥀", 401));
        }

    if (!user) {
         return next(new AppError("მომხმარებელი არ არსებობს!", 404));
    }
        
        
        
    req.user = user;

       
    next();
    
    console.error("Auth Middleware Error:", error.message);

        
    if (error.name === "TokenExpiredError") {
        return next(new AppError("თქვენი ავტორიზაციის დრო ამოიწურა, გთხოთ გაიაროთ თავიდან!", 401));
    }

        return next(new AppError("you are not authorized!", 401));
    
    
})


module.exports = protect