import React from 'react'
import RegisterHeader from '../components/register/RegisterHeader'
import RegisterForm from '../components/register/RegisterForm'


const Register= () => {
  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4">
      
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">

        <RegisterHeader/>
         <RegisterForm/>
      </div>

    </div>
  )
}

export default Register
