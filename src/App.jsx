import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import Dashborad from './assets/pages/Dashborad'
import Products from './assets/pages/Products'
import ProductsDetails from './assets/pages/ProductsDetails'
import Navbar from './components/Navbar'
import AddCart from './assets/pages/AddCart'
import LoginPage from './components/LoginPage'
import Register from './components/Register'
import { ToastContainer } from 'react-toastify'
import CartProvider from './context/CartProvider'

function App() {
  const [count, setCount] = useState(0)
 
 
  return (
    <>
    <CartProvider>
    <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path='/' element={<Dashborad/>}></Route>
      <Route path='/product' element={<Products/>}></Route>
      <Route path='/product/:id' element={<ProductsDetails/>}></Route>
      <Route path='/addcart' element={<AddCart/>}></Route>
      <Route path='/login' element={<LoginPage/>}></Route>
      <Route path='/register' element={<Register/>}></Route>
    </Routes>
    </BrowserRouter>
    </CartProvider>
    </>
  )
}

export default App


// import { useState } from 'react'
// import './App.css'
// import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'

// import Dashborad from './assets/pages/Dashborad'
// import Products from './assets/pages/Products'
// import ProductsDetails from './assets/pages/ProductsDetails'
// import Navbar from './components/Navbar'
// import AddCart from './assets/pages/AddCart'
// import LoginPage from './components/LoginPage'
// import Register from './components/Register'
// import { ToastContainer } from 'react-toastify'

// // 🔥 Create inner component to use useLocation
// function MainApp() {
//   const location = useLocation();

//   return (
//     <>
//       {/* ✅ Hide Navbar on login & register */}
//       {location.pathname === "/login" || location.pathname === "/register" 
//         ? null 
//         : <Navbar />
//       }

//       <Routes>
//         <Route path='/' element={<Dashborad/>} />
//         <Route path='/product' element={<Products/>} />
//         <Route path='/product/:id' element={<ProductsDetails/>} />
//         <Route path='/addcart' element={<AddCart/>} />
//         <Route path='/login' element={<LoginPage/>} />
//         <Route path='/register' element={<Register/>} />
//       </Routes>
//     </>
//   )
// }

// function App() {
//   return (
//     <>
//       <BrowserRouter>
//         <MainApp />
//       </BrowserRouter>
//       <ToastContainer/>
//     </>
//   )
// }

// export default App