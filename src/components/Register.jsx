import React, { useState } from 'react'
import { Link } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';

const Register = () => {
  const [email, setEmail] = useState();
  const [name, setName] = useState();
  const [password, setPassword] = useState();
  const [repassword, setRepassword] = useState();

  function handleForm(e) {
    e.preventDefault();
   const  User = {
      name,
      email,
      password,
      repassword
    }

     localStorage.setItem("user",JSON.stringify(User));
      const notify = () => toast.success('Register Sucessfully');

  }

  return (
    <div className=' d-flex flex-column align-items-center justify-content-center CustomFormR '>
      <h3 className='text-primary'>Register</h3>
      <hr />

      <form onSubmit={handleForm}>
        <div className="form-floating mb-3 ">
          <input type="text" className="form-control customInput" onChange={(e) => setName( e.target.value)} id="floatingInput" placeholder="name" />
          <label htmlFor="floatingInput">Name</label>
        </div>
        <div className="form-floating mb-3">
          <input type="email" className="form-control customInput" onChange={(e)=>setEmail(e.target.value)} id="floatingPassword" placeholder="Email" />
          <label htmlFor="floatingPassword">Email</label>
        </div>
        <div className="form-floating mb-3">
          <input type="password" className="form-control customInput" onChange={(e) =>setPassword( e.target.value)} id="floatingPassword" placeholder="Password" />
          <label htmlFor="floatingPassword">Password</label>
        </div>
        <div className="form-floating">
          <input type="password" className="form-control customInput" onChange={(e) =>setRepassword( e.target.value)} id="floatingPassword" placeholder="Password" />

          <label htmlFor="floatingPassword">Re-Password</label>
        </div>
        <button className='btn btn-primary mt-4 mb-3' type='submit'>Register</button>

        <Link to='/login' className='text-center mt-2'>Already have account ? Login</Link>
      </form>
      <ToastContainer/>
    </div>


  )
}

export default Register
