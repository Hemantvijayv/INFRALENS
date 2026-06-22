import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const RegisterForm = () => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    city: "",
  });

  // Highlight border ke liye state
  const [cityError, setCityError] = useState(false);
  
  const navigate = useNavigate();

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:3000/api/auth/register",
        formData,
        {
          withCredentials: true,
        }
      );

      console.log(response.data);

      setFormData({
        username: "",
        email: "",
        password: "",
        city: "",
      });
      setCityError(false);

    } catch (error) {
      console.log(error.response?.data);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    if (e.target.name === "city" && e.target.value !== "") {
      setCityError(false);
    }
  };

  // 🔥 Google Login Handler: Popup + Highlight Dono Ek Saath
  const googleLoginHandler = () => {
    if (!formData.city || formData.city === "") {
      setCityError(true); // 1. Dropdown par Red border active karo
      
      // 2. Turant screen par popup alert dikhao
      alert("Entering city is must! Please select a city before continuing with Google.");
      
      // 3. Smoothly dropdown par focus le jao
      const cityDropdown = document.getElementsByName("city")[0];
      if (cityDropdown) {
        cityDropdown.scrollIntoView({ behavior: "smooth", block: "center" });
        cityDropdown.focus();
      }
      return; 
    }

    window.open(`http://localhost:3000/api/auth/google?city=${formData.city}`, "_self");
  };

  return (
    <div>
      <form onSubmit={submitHandler}>
        
        {/* Username */}
        <div className="mb-4">
          <label className="block mb-2 font-medium">Username</label>
          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-blue-500"
            placeholder="Enter username"
          />
        </div>

        {/* Email */}
        <div className="mb-4">
          <label className="block mb-2 font-medium">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-blue-500"
            placeholder="Enter email"
          />
        </div>

        {/* Password */}
        <div className="mb-4">
          <label className="block mb-2 font-medium">Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-blue-500"
            placeholder="Enter password"
          />
        </div>

        {/* 📍 City Dropdown (UI Fixed) */}
        <div className="mb-6">
          <label className="block mb-2 font-medium">City</label>
          <select
            name="city"
            value={formData.city}
            onChange={handleChange}
            // Tumhara original clean UI style wapas aa gaya hai, bas error aane par border laal hogi
            className={`w-full border rounded-lg p-3 outline-none transition-all duration-200 ${
              cityError 
                ? "border-red-500 bg-red-50 focus:border-red-500" 
                : "border-gray-300 bg-white focus:border-blue-500"
            }`}
          >
            <option value="">Select City</option>
            <option value="Jaipur">Jaipur</option>
            <option value="Delhi">Delhi</option>
            <option value="Mumbai">Mumbai</option>
            <option value="Bangalore">Bangalore</option>
          </select>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 active:scale-95 transition"
        >
          Register
        </button>

      </form>

      {/* OR Divider Line */}
      <div className="relative flex py-4 items-center">
        <div className="flex-grow border-t border-slate-200"></div>
        <span className="flex-shrink mx-4 text-slate-400 text-xs font-bold uppercase tracking-wider">or</span>
        <div className="flex-grow border-t border-slate-200"></div>
      </div>

      {/* Google Button */}
      <button
        onClick={googleLoginHandler}
        className="w-full flex items-center justify-center gap-2.5 border border-slate-300 bg-white hover:bg-slate-50 transition-colors py-3 rounded-lg font-bold text-sm text-slate-700 shadow-sm active:scale-95"
      >
        <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
          <path
            fill="#EA4335"
            d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.114-5.136 4.114A5.72 5.72 0 0 1 8.27 12.8a5.72 5.72 0 0 1 5.72-5.714c1.554 0 2.97.608 4.032 1.596l3.153-3.153A10.122 10.122 0 0 0 13.99 2 10.212 10.212 0 0 0 3.8 12.2a10.212 10.212 0 0 0 10.19 10.2c5.65 0 10.25-4.45 10.25-10.2 0-.664-.067-1.3-.19-1.915H12.24Z"
          />
        </svg>
        Continue with Google
      </button>

      <div className="text-center mt-4">
        <p className="text-gray-600">
          Already have an account?{" "}
          <span
            onClick={() => navigate("/login")}
            className="text-blue-600 font-semibold cursor-pointer hover:underline"
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
};

export default RegisterForm;