import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import userRoute from "./Routes/userRoute.js";
import movieRoute from "./Routes/movieRoute.js";



const app= express();
app.use(express.json());
app.use(cors())


mongoose.connect('mongodb+srv://jidhinsyam_db_user:uCB8ziRN1SgqZKXJ@cluster0.wnb0x6v.mongodb.net/')
.then(()=> console.log("database connected")
).catch((err)=> console.log(err)
)

app.use("/user",userRoute)
app.use("/movie",movieRoute)
 


app.listen(3000,()=>{ console.log("server is running port 3000");
})