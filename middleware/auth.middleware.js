import User from "../model/user.model.js"
import jwt from "jsonwebtoken";


export const protectRoute = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
    console.log(1);
        if(!authHeader || !authHeader.startsWith("Bearer ")){
            return res.status(401).json({
                message: "Unauthorized - no token provided"
            })
        }
        console.log(2);
        //Bearer eyc
        const token = authHeader.split(" ")[1];
        console.log(22);
        console.log(token);
        const decoded =jwt.verify(token, process.env.JWT_SECRET_KEY) 
        console.log(3);
        const user = await User.findById(decoded.userId).select("-password")
        console.log(user);
        if(!user){
            return res.status(404).json({
                message: "User not found"
            })
        }
        console.log(user);
        req.user = user;
        next();
    } catch (error) {
        res.status(500).json({
            message: "Internal server error in pr"
        })
    }
}

export const isAdmin = async (req, res, next) => {
    if(req.user?.role !== 'admin'){
        return res.status(401).json({
            message: "Access denied"
        })
    }
    next();
}