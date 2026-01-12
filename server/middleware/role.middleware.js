const AppError = require("../utils/appError")

const allowedTo = (...roles) => {
    return(req,res,next) => {
        if (!roles.includes(req.user.role)){
            return next(new AppError('you are not authorized'))
        }

        next()
    }
}
module.exports = allowedTo