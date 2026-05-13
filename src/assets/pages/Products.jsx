import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Catrgory from "../../components/Catrgory";
import { CartContext } from "../../context/CartProvider";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [load, setLoad] = useState(false);
  const [error, setError] = useState(false);
  const [category, setCategory] = useState("all")
  const [rate, setRate] = useState(0);

  const {state,dispatch} = useContext(CartContext)

  async function FetchApi() {
    try {
      const res = await fetch("https://dummyjson.com/products");
      const data = await res.json();
      setProducts(data.products);
      setLoad(true);
    } catch (err) {
      setError(true);
      setLoad(true);
      console.log(err);
    } finally {
      setLoad(true)
    }
  }

  let FilterProduct = products;

  if (category !== "all") {
    FilterProduct = FilterProduct.filter((p) => (p.category === category))
  }


  if (rate !== 0) {
    FilterProduct = FilterProduct.filter((p) => (
      p.rating = rate
    ))
  }


  useEffect(() => {
    FetchApi();
  }, [])

  return (
    <>
      <div className="container-fluid CustomM">
        <div className="row">
          <div className=" col-12 col-md-3 col-lg-2  bg-light border-end vh-100 ">
            <h4 className="mt-3">Categories</h4>
            {/* <h6 className="text-secondary">All Categories</h6> */}
            <hr />
            <ul>
              <li> <button onClick={() => setCategory("all")} className="filter btn">All Categories</button></li>
              <li> <button onClick={() => setCategory("fragrances")} className="filter btn">Fashion</button></li>

              <li> <button onClick={() => setCategory("furniture")} className="filter btn">Home & living</button></li>
              <li> <button onClick={() => setCategory("beauty")} className="filter btn">Beauty</button></li>
              <li> <button onClick={() => setCategory("smartphones")} className="filter btn">Electronics</button></li>
              {/* <li> <button onClick={()=> setCategory("")} className="filter btn">Sports</button></li>
                <li><a href="" className="filter btn"> Accessories</a></li> */}
            </ul>

          </div>
          <div className="col-12 col-md-9 col-lg-10 ">
            <div className="row mt-3 me-4 ">
              <div className="d-flex justify-content-between">
                <div className="left">
                  <h4 className="mb-1">All Products</h4>
                  <p className="text-secondary">Showing 1-12 of 120 products</p>
                </div>
                <div className="right">
                  <div className="dropdown">
                    Sort By :
                    <button className="btn btn-outline-secondary dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false">
                      Popularity
                    </button>
                    <ul className="dropdown-menu">
                      <li><button className="dropdown-item" onClick={() => setRate(5)}>5</button></li>
                      <li><button className="dropdown-item" onClick={() => setRate(4)}>4</button></li>
                      <li><button className="dropdown-item" onClick={() => setRate(3)}>3</button></li>
                    </ul>
                  </div>
                </div>
              </div>

              {FilterProduct.map((p, i) => (
                <div className=" col-12 col-sm-6 col-md-4 col-lg-3 mb-3">
                  <div className="card" style={{ width: "14rem" }} key={p.id}>
                    <img src={p.thumbnail} className="card-img-top CustomSize" alt="..." />
                    <div className="card-body">
                      <h5 className="card-title">{p.title.slice(0, 14)}</h5>
                      <p className="card-text">{p.description.slice(0, 40)} ...</p>
                      <Link to={`/product/${p.id}`} className="btn btn-outline-secondary me-2">Details</Link>
                      <button onClick={() => {
                        console.log("Clicked", p)
                        dispatch({
                          type: "ADD_TO_CART", payload: {
                            id: p.id,
                            title: p.title,
                            price: p.price,
                            thumbnail: p.thumbnail
                          }
                        })
                      }} className="btn btn-warning">Add Cart</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  )
};

export default Products;
