import React, { useState } from "react";
import { data } from "../../data/dataset";

const Cart = () => {
  const [products, setProducts] = useState(data);
  const [productsCount, setProductsCount] = useState(products.length);

  const handleDeleteAll = () =>{
    setProducts([]);
    setProductsCount(0);
  } 

  const handleReset = () =>{
    setProducts(data);
    setProductsCount(data.length);
  }
  const handleDelete = (id) => {
    const updatedProducts =  products.filter((x)=>(x.id!==id));
    setProducts(updatedProducts);
    setProductsCount(updatedProducts.length);
  }

  return (
    <div className="">
      <h1 className="text-center p-5 text-3xl text-white">Items in Cart : {productsCount}</h1>
      <div className="text-center space-x-5">
        <button onClick={handleDeleteAll} className="bg-red-700 font-bold cursor-pointer text-white p-2 rounded-xl w-30">Delete All</button>
        <button onClick={handleReset} className="bg-yellow-500 font-bold cursor-pointer text-white p-2 rounded-xl w-30">Reset</button>
      </div>
      <div className="flex justify-center items-center flex-col">
        {products.map((product) => {
          return (
            <div className="text-white h-20 w-100 border-2 border-white rounded-2xl flex justify-center items-center mt-8" key={product.id}>
            <div className="flex">
              <h1>Model : {product.name}, Rs. {product.price} <button onClick={()=>{handleDelete(product.id)}} className="bg-red-500 ml-3 p-2 rounded-2xl cursor-pointer">Delete</button></h1>
            </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Cart;
