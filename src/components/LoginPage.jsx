import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const LoginPage = () => {
    const [email, setEmail] = useState();
    const [password, setPassword] = useState();
   const usenavigate =  useNavigate();
    
    function HandleLogin(e){
      e.preventDefault();
     const users = JSON.parse(localStorage.getItem("users")) || []
     const user = users.find((u)=>u.email === email && u.password === password);

    localStorage.setItem("user",JSON.stringify(user))

     alert("Login Successful");

      usenavigate('/')
    }
 

  return (
    <div className=' d-flex flex-column align-items-center justify-content-center CustomForm'>
      <h2 className='text-primary'>LOGIN</h2>

      <form onSubmit={HandleLogin}>
      <div className="form-floating mb-3 ">
        <input type="email" className="form-control customInput" id="floatingInput" placeholder="name@example.com" onChange={(e)=>setEmail(e.target.value)} />
        <label for="floatingInput">Email address</label>
      </div>
      <div className="form-floating">
        <input type="password" className="form-control customInput" id="floatingPassword" placeholder="Password" onChange={(e)=>setPassword(e.target.value)}/>
        <label for="floatingPassword">Password</label>
      </div>
      <button className='btn btn-primary mt-4 w-100' type='submit'>Login</button>
      <br />
      <Link to='/register' className='text-dark mt-3'>Don't have Account ? <span className='text-primary mt-5'>Register</span></Link>
      </form>
    </div>
  )
}

export default LoginPage
