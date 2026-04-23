import jwt from "jsonwebtoken";
import User from "../model/User.js";

 export const authmiddleware = async (req, res, next) => {
  try {
    const token = req.cookies.token;
    if (!token) {
      return res.status(401).json({ message: "Not authenticated" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log("cookie received ",req.cookies)

    const user = await User.findById(decoded.id).select(
      "_id name email"
    );

    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    req.user = user; // 👈 FULL USER OBJECT
    next();
  } catch (error) {
     return res.status(401).json({ message: "Invalid token" });
  }
};
