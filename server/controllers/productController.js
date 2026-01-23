import Product from "../models/productModel.js";
export const createProduct= async (req,res)=>{
    const productData=new Product(req.body);
    if(!productData){
        res.status(404).json({mes:"data not found"});
    }
    await productData.save();
    res.status(200).json({msg:"product got created"})
} ;
export const getAll = async(req,res)=>{

try{
     const productData = await Product.find();
    if(!productData){
     return res.status(404).json({msg:"data not found"});
    }
    res.status(200).json(productData);
}

catch(error){
    res.status(500).json({error:error});
}
};
export const updateProduct= async (req,res)=>{
    try{
        const id = req.params.id;
        const ProductExist = await Product.findById(id);
        if(!ProductExist){
            return res.status(401).json({msg:"user not found"});
        }
        const updateData = await Product.findByIdAndUpdate(id,req.body,{
            new:true,
        });
        res.status(200).json(updateData);
    }
    catch(error){
        res.status(500).json({error:error})
    }
    };
export const deleteProduct= async (req,res)=>{
    try{
        const id = req.params.id;
        const ProductExist = await Product.findById(id);
        if(!ProductExist){
        return res.status(404).json({msg:"user not found"});
        }
        await Product.findByIdAndDelete(id);
        
        res.status(200).json({msg:"user deleted successfully"});
    }
    catch(error){
        res.status(500).json({error:error})
    }
    };



