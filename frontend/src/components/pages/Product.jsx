
import React, { createContext, useState,useEffect } from 'react'
import API from "../../api/axios";


function Product() {

const [productList, setProductList] = useState([])    


useEffect(() => {
const productData = async ()=>{  
  try{
      const productDetail = await API.get('/product/products',{
        withCredentials: true
      });
      
     setProductList(productDetail.data.products);
  }

  catch(err){
    
  }
}
productData();
}, []);


const categoryFilter  = async (e)=>{   
    const category =    Number(e.target.value)  
    try{
            const productDetail = await API.post('/product/productFilter',{category});      
            setProductList(productDetail.data.products);
    }
    catch(err){
        
    }
}



  return (
    <div className=" px-10 py-5">
         <div className='  flex justify-center items-center gap-10 text-xl'>
                <button value="1" onClick={categoryFilter} className="border-2 bg-emerald-500 font-bold p-2 rounded-2xl hover:bg-emerald-700">Mens</button>
                <button value="2" onClick={categoryFilter} className="border-2 bg-emerald-500 font-bold p-2 rounded-2xl hover:bg-emerald-700">Women</button>
                <button value="3" onClick={categoryFilter} className="border-2 bg-emerald-500 font-bold p-2 rounded-2xl hover:bg-emerald-700">Kids</button>
            </div>
    
        <div className="container mx-auto mt-5">
        {/* 3-column grid container */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {productList.map((product) => (  
                <div key={product._id} className="border p-4 rounded-lg shadow">
                
                    <img src={`http://localhost:3000/images/${product.image}`} alt={product.name} className="w-70 h-90 object-cover mb-2" />
                    <h2 className="text-xl font-bold">{product.name}</h2>
                    <p className="text-gray-600">Rs. {product.price}/-</p>
                    <button className="mt-4 bg-blue-500 text-white px-4 py-2 rounded">
                    Add to Cart
                    </button>
                </div>
                ))}
            </div>
        </div>
 </div>


  )
}

export default Product