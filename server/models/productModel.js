import mongoose from "mongoose";
const productSchema =mongoose.Schema({
    Name:{type:String,require:true},
    Quantity:{type:Number,require:true},
    price:{type:Number,require:true}
});
const product=mongoose.model("product",productSchema)
export default product