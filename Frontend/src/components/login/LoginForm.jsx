import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useSearchParams } from "react-router-dom"; 
import { useProjects } from "../../context/ProjectContext"; // 👈 Context Link Kiya

const LoginForm = () => {
  const [formData, setFormData] = useState({
    identifier: "",
    password: "",
  });

  const [searchParams] = useSearchParams();
  const [loginError, setLoginError] = useState("");
  const navigate = useNavigate();
  
  const { setCurrentAdmin } = useProjects(); // 👈 Context function nikala

  useEffect(() => {
    const errorType = searchParams.get("error");
    if (errorType === "not_registered") {
      setLoginError("There was a problem logging in. Check your email or create an account.");
    } else if (errorType === "server_error") {
      setLoginError("Internal server error. Please try again later.");
    }
  }, [searchParams]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      const payload = { password: formData.password };
      if (formData.identifier.includes("@")) {
        payload.email = formData.identifier;
      } else {
        payload.username = formData.identifier;
      }

      const response = await axios.post(
        "http://localhost:3000/api/auth/login",
        payload,
        { withCredentials: true }
      );
      
      if(response.data) {
         const loggedInUser = response.data.user || response.data;

         localStorage.setItem("loggedInUser", JSON.stringify(loggedInUser));
         setCurrentAdmin(loggedInUser);

         alert("Logged in Successfully!");

         // ✅ ROLE-BASED REDIRECTION LOGIC
         if (loggedInUser.role === "admin") {
           navigate("/dashboard"); // Admin hai toh dashboard par bhejo
         } else {
           navigate("/"); // User hai toh Home page par bhejo
         }
      }
    } catch (error) {
      setLoginError("Invalid credentials. Check your email or password.");
    }
  };

  const googleLoginHandler = () => {
    window.open("http://localhost:3000/api/auth/google?flow=login", "_self");
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-xl shadow-sm">
      
      {/* 🚨 ALERT BOX */}
      {loginError && (
        <div className="mb-6 flex items-start gap-3 bg-red-50 border border-red-200 text-slate-800 p-4 rounded-xl animate-fadeIn">
          <div className="w-5 h-5 rounded-full border-2 border-red-600 flex items-center justify-center text-red-600 text-xs font-black shrink-0 mt-0.5">
            !
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold leading-relaxed">{loginError}</p>
          </div>
        </div>
      )}

      <form onSubmit={submitHandler}>
        <div className="mb-4">
          <label className="block mb-2 font-medium text-slate-700">Email or Username</label>
          <input
            type="text"
            name="identifier"
            value={formData.identifier}
            onChange={handleChange}
            placeholder="Enter username or email"
            className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-blue-500"
          />
        </div>

        <div className="mb-6">
          <label className="block mb-2 font-medium text-slate-700">Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter password"
            className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-blue-500"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
        >
          Login
        </button>
      </form>

      <div className="relative flex py-4 items-center">
        <div className="flex-grow border-t border-slate-200"></div>
        <span className="flex-shrink mx-4 text-slate-400 text-xs font-bold uppercase tracking-wider">or</span>
        <div className="flex-grow border-t border-slate-200"></div>
      </div>

      <button
        onClick={googleLoginHandler}
        className="w-full flex items-center justify-center gap-2.5 border border-slate-300 bg-white hover:bg-slate-50 py-3 rounded-lg font-bold text-sm text-slate-700 shadow-sm active:scale-95 transition"
      >
        <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
          <path
            fill="#EA4335"
            d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.114-5.136 4.114A5.72 5.72 0 0 1 8.27 12.8a5.72 5.72 0 0 1 5.72-5.714c1.554 0 2.97.608 4.032 1.596l3.153-3.153A10.122 10.122 0 0 0 13.99 2 10.212 10.212 0 0 0 3.8 12.2a10.212 10.212 0 0 0 10.19 10.2c5.65 0 10.25-4.45 10.25-10.2 0-.664-.067-1.3-.19-1.915H12.24Z"
          />
        </svg>
        Continue with Google
      </button>

      <div className="text-center mt-6">
        <p className="text-gray-600 text-sm">
          Don't have an account?{" "}
          <span
            onClick={() => navigate("/register")}
            className="text-blue-600 font-semibold cursor-pointer hover:underline"
          >
            Register
          </span>
        </p>
      </div>
    </div>
  );
};

export default LoginForm;