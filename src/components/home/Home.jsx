import React, { useState } from 'react'

const Home = () => {
    const[productName,setProductName] = useState('');
    const[productPrice,setProductPrice] = useState('');

    const handleAddToCart = (e) =>{
        e.preventDefault();
        if(productName && productPrice){
            const newProduct = {
                id:Date.now(),
                name:productName,
                price:productPrice
            }
            console.log(newProduct);
        }
    }

  return (
    <div className='flex justify-center items-center flex-col h-screen'>
        <h1 className='text-3xl font-semibold text-white'>Add Product</h1>
        <form action="" onSubmit={handleAddToCart} className='h-120 w-120 border-2 border-white mt-5 rounded-3xl flex justify-center items-center flex-col text-xl text-white'>
            <h2 className='mt-5'>ProductName : <input type="text" className='border-2 border-white outline-none rounded-2xl h-10 pl-3' value={productName} onChange={(e)=>{setProductName(e.target.value)}}/></h2>
            <h2 className='mt-5'>ProductPrice : <input type="number" className='border-2 border-white outline-none rounded-2xl h-10 pl-3 pr-3'value={productPrice} onChange={(e)=>{setProductPrice(e.target.value)}}/></h2>
            <button type='submit' className='mt-3 bg-white text-lg py-1 px-2 rounded-lg font-semibold text-gray-900 cursor-pointer'>Add to Cart</button>
        </form>
    </div>
  )
}

export default Home