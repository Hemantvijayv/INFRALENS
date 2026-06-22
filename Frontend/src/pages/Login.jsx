import React from "react";
import LoginHeader from "../components/login/LoginHeader";
import LoginForm from "../components/login/LoginForm";

const Login = () => {
  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4">

      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">

        <LoginHeader />
        <LoginForm />

      </div>

    </div>
  );
};

export default Login;