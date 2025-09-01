import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { authAPI } from '../services/api';

function Forgot_Password() {
  const navigate = useNavigate();
  const EyeIcon = ({ onClick }) => (
    <svg onClick={onClick} className="w-5 h-5 text-gray-400 cursor-pointer hover:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
    </svg>
  );

  const EyeOffIcon = ({ onClick }) => (
    <svg onClick={onClick} className="w-5 h-5 text-gray-400 cursor-pointer hover:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.542-7 .946-3.112 3.586-5.545 6.89-6.334M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3l18 18"></path>
    </svg>
  );

  // State
  const [step, setStep] = useState("email"); // "email" | "otp" | "reset"
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [sentOtp] = useState(""); // mock OTP for now

  const inputs = useRef([]);

  // OTP input handling
  const handleChange = (value, index) => {
    if (/^[0-9]?$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);
      if (value && index < 3) {
        inputs.current[index + 1].focus();
      }
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputs.current[index - 1].focus();
    }
  };

  // Email validation
  const validateEmail = (email) => /\S+@\S+\.\S+/.test(email);

  // Step 1: Get OTP
  const handleGetOtp = async () => {
    if (!email) return setError("Email is required");
    if (!validateEmail(email)) return setError("Please enter a valid email address");

    try {
      setError("");
      await authAPI.sendOtp(email); // 🔗 backend
      setStep("otp");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to send OTP");
    }
  };

  // Step 2: Verify OTP
  const handleSubmitOtp = async () => {
    if (otp.some((digit) => digit === "")) return setError("Please enter all 4 digits of the OTP");

    try {
      setError("");
      await authAPI.verifyOtp(email, otp.join("")); // 🔗 backend
      setStep("reset");
    } catch (err) {
      setError(err.response?.data?.message || "Invalid OTP, please try again");
    }
  };


  // Step 3: Reset Password
  const handleResetPassword = async () => {
    if (!password || !confirmPassword) return setError("Both fields are required");
    if (password !== confirmPassword) return setError("Passwords do not match");
    if (password.length < 6) return setError("Password must be at least 6 characters");

    try {
      setError("");
      await authAPI.resetPassword(email, password); // 🔗 backend
      alert(" Password reset successful!");
      setStep("email");
      setEmail("");
      setOtp(["", "", "", ""]);
      setPassword("");
      setConfirmPassword("");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to reset password");
    }
  };

  return (
    <div className="w-full min-h-[100vh] bg-[#d8dad8] flex flex-col lg:flex-row overflow-y-auto">
      {/* ---------- LEFT PANEL ---------- */}
      <div className="w-full lg:w-1/2 p-8 lg:pt-12 flex flex-col justify-center text-white bg-cover bg-center relative">
        <div className="absolute inset-0 bg-black bg-cover bg-center bg-[url('./Waste.jpg')]"></div>

        {/* Blur Overlay */}
        <div className="relative z-10 p-4 rounded-lg bg-gray-600/40 backdrop-blur-sm">
          <div className="flex items-center gap-4 mb-6 flex-wrap">
            <img
              src="./recycle.svg"
              alt="WasteZero Logo"
              className="w-10 h-10 rounded-full"
            />
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold break-words max-w-full text-center lg:text-left">
              WasteZero
            </h1>
          </div>

          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold mb-3 break-words max-w-full text-center lg:text-left">
            Join the Recycling Revolution
          </h2>

          <p className="text-sm sm:text-base lg:text-lg text-gray-200 mb-8 break-words max-w-full text-center lg:text-left">
            WasteZero connects volunteers, NGOs, and administrators to schedule
            pickups, manage recycling opportunities, and make a positive impact
            on our environment.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-opacity-20 p-4 rounded-lg backdrop-blur-sm bg-[#d8dad8]">
              <img
                src="./calendar.png"
                alt="calendar"
                className="w-[40px] sm:w-[48px] h-[40px] sm:h-[44px]"
              />
              <h3 className="font-bold text-black text-base sm:text-lg">
                Schedule Pickups
              </h3>
              <p className="text-xs sm:text-sm text-black">
                 Schedule your waste collection with ease.
              </p>
            </div>
            <div className="bg-opacity-20 p-4 rounded-lg backdrop-blur-sm bg-[#d8dad8]">
              <img
                src="./search.png"
                alt="search"
                className="w-[40px] sm:w-[48px] h-[40px] sm:h-[44px]"
              />
              <h3 className="font-bold text-black text-base sm:text-lg">
                Track Impact
              </h3>
              <p className="text-xs sm:text-sm text-black">
                Measure how you’re helping the planet.
              </p>
            </div>
            <div className="bg-opacity-20 p-4 rounded-lg backdrop-blur-sm bg-[#d8dad8]">
              <img
                src="./hands.png"
                alt="hands"
                className="w-[40px] sm:w-[48px] h-[40px] sm:h-[44px]"
              />
              <h3 className="font-bold text-black text-base sm:text-lg">
                Volunteer
              </h3>
              <p className="text-xs sm:text-sm text-black">
                Together, let’s power the recycling movement.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ---------- RIGHT PANEL ---------- */}
      <div className="w-full lg:w-1/2 p-10 flex flex-col justify-center items-center bg-[#3f594f]">
        <div className="rounded-xl shadow-lg w-full max-w-md p-8 text-center bg-[#d8dad8]">
          {step === "email" && (
            <>
              <h2 className="text-2xl font-semibold text-black mb-2">
                Forgot Password
              </h2>
              <p className="text-gray-700 text-sm mb-4">
                Enter your registered email address. We’ll send you a 4-digit OTP to verify your identity.
              </p>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className="w-full p-3 border border-black rounded-md mb-2 text-black"
              />
              {error && <p className="text-red-600 text-sm mb-3">{error}</p>}
              <button
                onClick={handleGetOtp}
                className="w-full bg-green-700 text-white py-3 rounded-md hover:bg-green-800 transition"
              >
                Get OTP
              </button>
              <p 
                onClick={() => navigate("/login")} 
                className="mt-6 text-sm text-gray-600 cursor-pointer hover:underline"
              >
                ← Back to Login
              </p>
            </>
          )}

          {step === "otp" && (
            <>
              <h2 className="text-2xl font-semibold text-black mb-2">Enter OTP</h2>
              <p className="text-gray-700 text-sm mb-4">
                  We’ve sent a 4-digit OTP to your email.
              </p>

              <div className="flex justify-center gap-3 mb-3">
                {otp.map((digit, index) => (
                  <input
                      key={index}
                      type="text"
                      maxLength="1"
                      value={digit}
                      ref={(el) => (inputs.current[index] = el)}
                      onChange={(e) => handleChange(e.target.value, index)}
                      onKeyDown={(e) => handleKeyDown(e, index)}
                      className="w-12 h-12 text-center text-lg font-bold border-2 border-black rounded-md text-black"
                    />
                ))}
              </div>
              {error && <p className="text-red-600 text-sm mb-3">{error}</p>}
              <button
                onClick={handleSubmitOtp}
                className="w-full bg-green-700 text-white py-3 rounded-md hover:bg-green-800 transition"
              >
                Verify OTP
              </button>
            </>
          )}

          {step === "reset" && (
            <>
              <h2 className="text-2xl font-semibold text-black mb-2">
                Change Password
              </h2>
              <p className="text-gray-700 text-sm mb-4">
                Create a strong new password (at least 6 characters). Make sure both fields match.
              </p>

              <div className="relative mb-4">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="New Password"
                  className="w-full p-3 border border-black rounded-md text-black"
                />
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                  {showPassword ? (
                    <EyeOffIcon onClick={() => setShowPassword(false)} />
                  ) : (
                    <EyeIcon onClick={() => setShowPassword(true)} />
                  )}
                </div>
              </div>

              <div className="relative mb-4">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm Password"
                  className="w-full p-3 border border-black rounded-md text-black"
                />
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                  {showConfirmPassword ? (
                    <EyeOffIcon onClick={() => setShowConfirmPassword(false)} />
                  ) : (
                    <EyeIcon onClick={() => setShowConfirmPassword(true)} />
                  )}
                </div>
              </div>

              {error && <p className="text-red-600 text-sm mb-3">{error}</p>}
              <button
                onClick={handleResetPassword}
                className="w-full bg-green-700 text-white py-3 rounded-md hover:bg-green-800 transition"
              >
                Reset Password
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default Forgot_Password;
