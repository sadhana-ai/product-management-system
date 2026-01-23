//hello everyone
import express from "express";
import mongoose from "mongoose";
import  dotenv from "dotenv";
import router from "./routes/productRoute.js";
import cors from "cors";
import bodyParser from "body-parser";
dotenv.config();
 
const PORT = process.env.PORT;

const app = express ();

app.get ("/sadhana",(req,res)=>{res.send("hello everyone")});// request response , (req,res)path

const MONGO_URL= process.env.MONGO_URL;
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended:true}));
app.use(cors({origin:"*"}));
app.use('/api',router)


mongoose.connect(MONGO_URL)
//then is used for promissies  
.then(()=>{console.log("mongo db is connected");
    app.listen(PORT,()=>{
        console.log(`server is running on http://localhost:${PORT}`)})

})
.catch()
app.listen(PORT,()=>{console.log(`server is running on http://localhost:${PORT}`)}); //port number ``(formating , back tick)
