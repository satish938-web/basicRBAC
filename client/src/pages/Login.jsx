import React from 'react'
import { useAuth } from '../context/AuthContext'
import {useNavigate} from 'react-router-dom'
const Login = () => {
    const {login}=useAuth();
    const navigate =useNavigate()

    const handleLogin = (role) =>{
        const userData={
            email:role==="admin"?"aadmin@test.com":"user@test.com",
            role,
        }

        login(userData);

        if(role ==="admin"){
            navigate("/admin");
        }
        else{
            navigate("/user")
        }
    }
  return (
   <div className="min-h-screen flex items-center justify-center bg-gray-100">
     <div className="bg-white p-6 rounded shadow w-80">
         <h2 className="text-xl font-bold mb-4 text-center">Login</h2>
         <button
          onClick={() => handleLogin("user")}
          className="w-full bg-blue-500 text-white py-2 rounded mb-2"
        >
          Login as User
        </button>

         <button
          onClick={() => handleLogin("admin")}
          className="w-full bg-green-500 text-white py-2 rounded"
        >
          Login as Admin
        </button>
     </div>
   </div>
  )
}

export default Login