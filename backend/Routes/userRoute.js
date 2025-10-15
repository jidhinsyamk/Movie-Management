import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../model/userModel.js"

const router=express.Router();

router.post("/register", async(req,res)=>{
    try{
        const{name,email,password}=req.body;

        const existingUser= await User.findOne({email});
        if(existingUser){
            return res.status(400).json({message:"User already exisits"})
        }

        const hashedPassword= await bcrypt.hash(password,10);
        const newUser=new User({name,email,password:hashedPassword})
        await newUser.save();
        
        return res.status(201).json({message:"user registerd successfully",user:newUser})

    }catch(error){
        return res.status(500).json({message:"Somthing went Wrong",error:error.message});
    }
})


router.post("/login", async(req,res)=>{
    try{
        const{email,password}=req.body;
        const user=await User.findOne({email});
        if(!user){
            return res.status(404).json({message:"user not found"})
        }
         const isPasswordCorrect= await bcrypt.compare(password,user.password);
         if(!isPasswordCorrect){
            return res.status(400).json({message:"invalied credentials"})
         }

         const token =jwt.sign({_id:user.id},"SecretKey",{expiresIn:"1h"})

         res.status(200).json({message:"login successfull",user,token})

    }catch (error) {
  console.error("Register error:", error);  
  return res.status(500).json({
    message: "Something went wrongdd",
    error: error.message,
  });
}
})


export default router;