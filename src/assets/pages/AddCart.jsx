import React, { useContext, useEffect, useState } from 'react'
import { ThemeContext } from '../../context/ThemeProvider';
import { CartContext } from '../../context/CartProvider';

const AddCart = () => {

  const { theme, toggleBtn } = useContext(ThemeContext);
  const { state, dispatch } = useContext(CartContext)
  // const [cart, setCart] = useState([]);

  // //load data
  // useEffect(() => {
  //   const data = JSON.parse(localStorage.getItem("cart")) || []
  //   setCart(data);
  // }, [])

  // function remove(index) {
  //   const newCart = state.filter((_, i) => i !== index);
  //   setCart(newCart);
  //   localStorage.setItem("cart", JSON.stringify(newCart));
  // }


  // const total = state?.reduce((acc, item) => acc + item.price, 0) || 0
  return (
    <div className={`${theme == 'light' ? 'bg-light text-dark' : 'bg-dark text-light'} p-2`}>
      <h1>Shopping Cart</h1>
      <div className="container CustomM">
        <div className="row">
          <div className="col-8" >
            <table className="table border">
              <thead>
                <tr>
                  <th scope="col">Product</th>
                  <th scope='col'>Title</th>
                  <th scope="col">Price</th>
                  <th scope="col">Quantity</th>
                  <th scope='col'>Remove</th>
                </tr>
              </thead>

              <tbody>
                {state.cart?.length === 0 ? (
                  <tr></tr>
                ) : (


                  state.cart.map((p, i) => (
                    <tr>
                      {/* <th scope="row">1</th> */}
                      <td><img src={p.thumbnail} alt="" className='CustImgSize' /></td>
                      <td>{p.productName}</td>
                      <td>{p.productPrice}</td>
                      <td>{p.productQuantity}</td>
                      <td> <button onClick={()=>dispatch({type:"REMOVE_TO_CART",payload:p.id})} className='btn' ><i className="fa-solid fa-x"></i></button></td>
                    </tr>
                  )))
                }
              </tbody>
            </table>
          </div>
          <div className="col-4">
            <div className='orderSummry border p-4 rounded '>
              <h5>Order Summry</h5>
              <hr />
              <div className="div d-flex justify-content-between">
                <p>DeliveryCharge</p>
                <p>{state.deliveryCharge }</p>
              </div>
              <div className="div d-flex justify-content-between">
                <p>Discount</p>

                <p>{state.discount }%</p>
              </div>
              <div className="div d-flex justify-content-between">
                <p>PlatformFee</p>
                <p>{state.platformFee }</p>
              </div>
              <hr />
              <div className="div d-flex justify-content-between">
                <h6>Total</h6>
                <p>{(state.totalAmount || 0).toFixed(2)}</p>
              </div>
              <button className='btn kg-btn'>Proceed to CheckOut</button>
              <p className='mt-3'>we Accept</p>
              <div className='d-flex gap-3'>
                <i className="fa-brands fa-cc-visa textM bg-warning"></i>
                <i className="fa-brands fa-cc-paypal textM bg-primary"></i>
              </div>

            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

export default AddCart
