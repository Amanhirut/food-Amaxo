// import jwt from "jsonwebtoken"
// const authMiddleware = async(req,res,next)=>{
//     const {token} =req.headers;
//     if (!token) {
//         return res.json({success:false,message:"Not authorized login again"})
        
//     }try {
//         const token_decode = jwt.verify(token,process.env.JWT_SECRET);
//         req.body.userId = token_decode.id;
//     } catch (error) {
//         console.log(error);
//         res.json({success:false,message:"Error"})
//     }
// }
// export default authMiddleware;

import jwt from "jsonwebtoken";

const authMiddleware = async (req, res, next) => {
  try {
    const token = req.headers.token; // or "authorization" if using Bearer token
    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Not authorized, login again",
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach userId to req, not req.body
    req.userId = decoded.id;

    next(); // important to call next() to continue
  } catch (error) {
    console.error(error);
    res.status(401).json({
      success: false,
      message: "Invalid token",
    });
  }
};

export default authMiddleware;


