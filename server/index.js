//hello everyone
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import router from "./routes/productRoutes.js";
import cors from "cors";
import bodyParser from "body-parser";
dotenv.config();
const PORT = process.env.PORT;

const app = express ();


app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended: true}));
app.use(cors({origin:"+"}));
app.use('/api',router);


app.get("/Aishwarya",(req,res)=>{res.send("Hello Everyone!!!")});
const MONGO_URL=process.env.MONGO_URL;
mongoose.connect(MONGO_URL)
.then(()=>{console.log("mongo db is connected successfully!!");
   app.listen(PORT,()=>{console.log(`server is running on http://localhost:${PORT}`)})

})

.catch()
app.listen(PORT,()=>{console.log(`server is running on http://localhost:${PORT}`)}); //port number ``(formating , back tick)

