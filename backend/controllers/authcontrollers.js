import User from "../model/User.js"
import jwt from "jsonwebtoken"
import bcrypt from "bcryptjs"

export const registeruser =async(req,res)=> {
    try {
        const {name,email,password}=req.body
        const userexist =await User.findOne({email})
        if(userexist){
            return res.status(400).json({message:"User already exists"})
        }
        const salt=await bcrypt.genSalt(10)
        const hashedpassword=await bcrypt.hash(password,salt)

        const user= await User.create({
             name,
             email,
             password:hashedpassword
        })

        
  res.status(201).json({
      message: "User registered successfully",
      user: { id: user._id, email: user.email }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


export const loginuser=async(req,res)=>{
try {
    const {email,password}=req.body;
    const user=await User.findOne({email})
    if(!user){
        return res.status(400).json({ message:"Invalid credentials"})
    }
    const isMatch =await bcrypt.compare(password,user.password)
    if(!isMatch){
         return res.status(400).json({ message:"Invalid credentials"})
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    res.cookie("token", token, {
      httpOnly: true,
      secure: false, // true in production (https)
      sameSite: "lax",
    });

    res.json({
      message: "Login successful",
      token,
      user: { id: user._id, email: user.email }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }


     } 


  export const logoutUser = async (req, res) => {
  try {
    res.cookie("token", "", {
      httpOnly: true,
      expires: new Date(0), // expire immediately
    });

    res.json({ message: "Logged out successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

     




