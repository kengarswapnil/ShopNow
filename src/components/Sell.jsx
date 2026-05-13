
import React, { useEffect, useState } from 'react'

const Sell = () => {

  const [product, setProduct] = useState([]);
  const [load, setLoad] = useState(false);
  const [err, Seterr] = useState(false);

  async function FetchApi() {
    try {
      const res = await fetch("https://dummyjson.com/products")
      const data = await res.json();
      const limitData = data.products.slice(4, 8);
      console.log(limitData)
      setProduct(limitData);
      setLoad(true);

    } catch (err) {
      console.log(err)
      setLoad(true)
    }
    finally {
      Seterr(true);
    }
  }

  useEffect(() => {
    FetchApi()
  }, [])

  return (
    <div>
      <div className="container-fluid  bg-light  mt-4 p-3">
        <div className="row mx-auto">
          <div className='my-3 d-flex justify-content-between'>
            <div className="left"><h5>Best Selling Products</h5></div>
            <div className="right "> <h6 className='colorOrange'>View all</h6></div>
          </div>
          {product.map((p, i) => (
            <div className="col-3" key={i}>
              <div className="card card-color" style={{ width: "17rem" }}>
                <img src={p.thumbnail} className="card-img-top CustomSize" alt="..." />
                <div className="card-body">
                  <h5 className="card-title">{p.title.slice(0, 20)}</h5>
                  <p className="card-text">{p.description.slice(0, 50)} ...</p>
                  <p className="card-text">Price: ${p.price}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}



export default Sell
