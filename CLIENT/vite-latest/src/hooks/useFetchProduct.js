import { useState, useEffect } from "react";

const UseFetchProduct = () => {
  const [product, setProduct] = useState([]);
  const [loading, setLoading] = useState(true);

  async function getProduct() {
    try {
      let res = await fetch("http://localhost:5000/api/products");
      let data = await res.json();
      setProduct(data);
    } catch (error) {
      console.log("xeta bas verdi:", error);
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    getProduct();
  }, []);

  async function postProduct(newProduct) {
    const res = await fetch("http://localhost:5000/api/products", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newProduct),
    });
    const data = await res.json();
    setProduct((prev)=>[...prev,data]);
  }

  async function putProduct(id, updateProduct) {
    const res = await fetch(`http://localhost:5000/api/products/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updateProduct),
    });
    const data = await res.json();
    setProduct((prev) => prev.map((item) => (item._id === id ? data : item)));
  }

  async function deleteProduct(id) {
    const res = await fetch(`http://localhost:5000/api/products/${id}`, {
      method: "DELETE",
    });
    if (res.ok) {
        setProduct((prev)=>prev.filter((item)=>item._id !== id))
    }
  }

  return{
    product,loading,getProduct,postProduct,putProduct,deleteProduct
  }
};

export default UseFetchProduct;
