import React, { useContext } from 'react'
import girl from '../assets/girlImage.png'
import { ThemeContext } from '../context/ThemeProvider'
const Hero = () => {
  const {theme,toggleBtn} = useContext(ThemeContext)
  return (
    <div >
      <div className="container-fluid pt-5 ps-5 pe-5 Custom-Bg CustomM">
        <div className="row d-flex justify-content-between  ">
          <div className=" col-5  mt-3 p-3">
            <h6 className='colorOrange'>Summer Sale</h6>
            <h1>Discover Amazing <br /> Products</h1>
            <p>Shop the latest trends in fashion,electronics,home appliances <br /> and more at the best prices</p>
            <button className='btn kg-btn me-3'>ShopNow</button>
            <button className='btn btn-outline-dark'>Explore Deel</button>

          </div>
          <div className=" col-4 ">
            <img src={girl} alt="" className='customSize' />
          </div>
        </div>

      </div>
      <div className="container-fluid mt-4">
        <div className="row d-flex justify-content-center gap-5">
          {/* <div className="col-3 d-flex border mb-2 p-3 rounded text-center">
            <div className="left me-3"><i className="fa-solid fa-truck-moving"></i>
            </div>
            <div className="right">
              <h6>Free Shipping</h6>
              <p>On orders over $50</p>
            </div>
          </div> */}
          <div className="col-3 d-flex border mb-2 p-3 rounded ">
            <div className="left me-2"><i className="fa-solid fa-truck-moving Fonts"></i>
            </div>
            <div className="right">
              <h6>Free Shipping</h6>
              <p>On orders over $50</p>
            </div>
          </div>
          <div className="col-3 d-flex border mb-2 p-3 rounded">
            <div className="left me-2"><i className="fa-solid fa-lock Fonts"></i>
            </div>
            <div className="right">
              <h6>Secure Payment</h6>
              <p>On orders over $50</p>
            </div>
          </div>  
          <div className="col-3 d-flex border mb-2 p-3 rounded ">
            <div className="left me-2"> <i className="fa-solid fa-arrow-rotate-left Fonts"></i>
            </div>
            <div className="right">
              <h6>Easy Returns</h6>
              <p>On orders over $50</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Hero
