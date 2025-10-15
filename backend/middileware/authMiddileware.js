import express from "express";
import jwt from "jsonwebtoken";

export const protect=(req,res,next)=>{
    const authHeader=req.headers.authorization;
    if(!authHeader || !authHeader.startsWith("Bearer"))
      return res.status(401).json({message:"no Token"})

    const token= authHeader.split(" ")[1];
    try{
       const decoded=jwt.verify(token ,"SecretKey")
        req.user=decoded;
        next();
    }catch(error){
        res.status(401).json({message:"not autherized"});
    }

}