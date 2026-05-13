import React, { useContext, useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ThemeContext } from '../../context/ThemeProvider';
import { CartContext } from '../../context/CartProvider';

const ProductsDetails = () => {
  const { id } = useParams();
  const [product, setProducts] = useState(null);
  const navigate = useNavigate();

  const { theme, ToggleBtn } = useContext(ThemeContext);
  const { state, dispatch } = useContext(CartContext)

  console.log(state)
  // function Addcart(){
  //   const oldCart = JSON.parse(localStorage.getItem("cart")) || []
  //   const updatedCart = [...oldCart,product];
  //   localStorage.setItem("cart",JSON.stringify(updatedCart));

  //   navigate('/addcart');
  // }







  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .then((data) => console.log(data))
      .catch((err) => console.log(err))
  }, [id])




  if (!product) return <h2>Loading...</h2>;

  return (
    <div className={`${theme == 'light' ? 'bg-light text-dark' : 'bg-dark text-light'} `}>
      <h1>ProductsDetails</h1>
      <div className="container CustomM p-2">
        <div className="row">
          <div className="" className={`col-12 col-md-6 mt-2  d-flex text-center ${theme == 'light' ? 'bg-light text-dark' : 'bg-dark text-light'}`}>
            <img src={product.thumbnail} className={`${theme == 'light' ? 'CustomBG ' : 'bg-dark'} border rounded `} alt="" />
          </div>
          <div className="" className={`col-12 mt-2 col-md-6 border rounded CustomBG p-3 ${theme == 'light' ? 'bg-light text-dark' : 'bg-dark text-light'}`}>
            <h1>{product.title.slice(0, 18)}</h1>
            <h3>price: ${product.price}</h3>
            <p>{product.description}</p>
            <div className='mb-2'>
              color:
              <div className="colorsdiv d-flex mt-2 gap-2">
                <div className="color1 "></div>
                <div className="color2"></div>
                <div className="color3"></div>
              </div>
            </div>
            <button onClick={() => {
              console.log("Clicked", product)
              dispatch( {
                type: "ADD_TO_CART", payload: {
                  id: product.id,
                  title: product.title,
                  price: product.price,
                  thumbnail:product.thumbnail   
                }
              })
            }} className='btn kg-btn me-3'>Add Cart</button>
            <button className='btn btn-dark'>Buy Now</button>
            <p className='mt-2'>Categories: {product.category}</p>
            <p>Tags:</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductsDetails
