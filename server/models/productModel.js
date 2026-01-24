import mongoose from "mongoose";
const productSchema = mongoose.Schema({
    name:{type:String,require:true}, quantity:{type:Number,require:true},
    price:{type:Number,require:true}
    
});
const Product=mongoose.model("Product",productSchema)
export default Product 