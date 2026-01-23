import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import router from "./routes/productRoute.js";
import bodyParser from "body-parser";
import cors from "cors";
dotenv.config();
const PORT = process.env.PORT
const app = express();
app.get("/ankita",(req,res)=>{res.send("hello World")});
const MONGO_URL= process.env.MONGO_URL;
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended:true}));
app.use(cors({origin:'*'}));
app.use('/api',router);

mongoose.connect(MONGO_URL)
.then(()=>{console.log("mongo is connected")
    app.listen(PORT,()=>{console.log(`server is running on http://localhost:${PORT}`)})
})
app.listen(PORT,()=>{console.log(`server is running on http://localhost:${PORT}`)});
