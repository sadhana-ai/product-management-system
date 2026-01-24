import axios from "axios";

import { useState} from "react";
import {useNavigate} from "react-router-dom";
import toast from "react-hot-toast";



const API_URL ="http://localhost:5000";

const Create = ()=>{

const [product,setProduct]=useState({
    name:"",
    quantity:"",
    price:"",
    
})
const navigate = useNavigate();


const handleChange = (e) => {
        const { name, value } = e.target;
        setProduct({
            ...product, [name]: value,
        });
    }
const handleSubmit = async (e)=>{
    e.preventDefault();
    try{
        const response = await axios.post(
            `${API_URL}/api/create`,
            product 
        );
        toast.success(response.data.msg);
    


    }

catch(error){
    const message = error.response?.dat?.msg||"An error occured. please try again";
    toast.error(message);
}
};
    return (<div>
        <h3> Add product </h3>
  <form  onSubmit={handleSubmit}>
<label htmlFor= "name">Name:</label>
<br />
<input 
type= "text"
id="name"
name ="name"
v//alue={name}
onChange={handleChange}
placeholder="Enter name" 
required
/>
<br /> <br/>

<label htmlFor= "quantity">Quantity:</label>
<br />
<input 
type= "number"
id="quantity"
name ="quantity"
// value={name}
onChange={handleChange}
placeholder="Enter quantity"
required
/>
<br /> <br />

<label htmlFor= "price">Price:</label>
<br />
<input 
type="number"
id="price"
name ="price"
//value={name}
onChange={handleChange}
placeholder="Enter price"
required
/>

<br /> <br />
<button type="submit" className="btn btn-primary w-100 fw-bold">Submit</button>
        </form>

    </div>)
}

export default Create;
