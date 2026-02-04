import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const API_URL = "http://localhost:5000";

const Create = () => {
  const [product, setProduct] = useState({
    name: "",
    quantity: "",
    price: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct({ ...product, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        `${API_URL}/api/create`,
        product
      );
      toast.success(response.data.msg || "Product added successfully");
      navigate("/");
    } catch (error) {
      toast.error(
        error.response?.data?.msg || "An error occurred. Please try again"
      );
    }
  };

  return (
    <div>
      <h3>Add Product</h3>

      <form onSubmit={handleSubmit}>
        <label>Name:</label><br />
        <input
          type="text"
          name="name"
          value={product.name}
          onChange={handleChange}
          placeholder="Enter name"
          required
        /><br /><br />

        <label>Quantity:</label><br />
        <input
          type="number"
          name="quantity"
          value={product.quantity}
          onChange={handleChange}
          placeholder="Enter quantity"
          required
        /><br /><br />

        <label>Price:</label><br />
        <input
          type="number"
          name="price"
          value={product.price}
          onChange={handleChange}
          placeholder="Enter price"
          required
        /><br /><br />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default Create;
