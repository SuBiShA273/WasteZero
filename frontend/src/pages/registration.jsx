import React, { useState } from 'react';
import { authAPI } from '../services/api';


const EyeIcon = ({ onClick }) => (
  <svg onClick={onClick} className="w-5 h-5 text-gray-400 cursor-pointer hover:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>
);

const EyeOffIcon = ({ onClick }) => (
  <svg onClick={onClick} className="w-5 h-5 text-gray-400 cursor-pointer hover:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.542-7 .946-3.112 3.586-5.545 6.89-6.334M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3l18 18"></path></svg>
);


export default function RegistrationPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    username: '',
    password: '',
    confirmPassword: '',
    role: 'volunteer',
    skills: [],
    location: '',
    bio: ''
  });

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      setIsLoading(false);
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters long');
      setIsLoading(false);
      return;
    }

    try {
      const userData = {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        role: formData.role.toLowerCase(),
        skills: formData.skills,
        location: formData.location || 'Not specified',
        bio: formData.bio || 'No bio provided'
      };

      const response = await authAPI.register(userData);

      if (response.success) {
        setSuccess(true);
        console.log('Registration successful:', response.user);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      {/* Card container with a max-width, shadow, and rounded corners. 
          It uses flexbox to manage the two-panel layout. 
          On large screens (lg), it's a row; on smaller screens, it defaults to a column. */}
      <div className="w-full mx-auto bg-white shadow-2xl rounded-2xl overflow-hidden flex flex-col lg:flex-row">

        {/* Left Panel: Informational content */}
        <div
          className="w-full lg:w-1/2 p-8 lg:pt-12 lg:flex lg:flex-col justify-center hidden text-white bg-cover bg-center relative"
        >
          {/* Background overlay */}
          <div className="w-full h-full absolute inset-0 bg-black bg-cover bg-center bg-[url('./Waste.jpg')]"></div>

          <div className="relative z-10 p-4 bg-gray-600/60 bg-opacity-60 rounded-lg">
            {/* Logo and Brand Name */}
            <div className="flex items-center gap-4 mb-6">
              <img src="./recycle.svg" alt="WasteZero Logo" className="w-10 h-10 rounded-full" />
              <h1 className="text-4xl font-bold">WasteZero</h1>
            </div>

            {/* Slogan and Description */}
            <h2 className="text-3xl font-semibold mb-3">Join the Recycling Revolution</h2>
            <p className="text-gray-200 mb-8">
              WasteZero connects volunteers, NGOs, and administrators to schedule pickups, manage recycling opportunities, and make a positive impact on our environment.
            </p>

            {/* Feature Cards Section */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* Feature Card 1 */}
              <div className="bg-white bg-opacity-20 p-4 rounded-lg backdrop-blur-sm">
                <img src="./calendar.png" alt="calender" className='w-[48px] h-[44px]' />
                <h3 className="font-bold text-black">Schedule Pickups</h3>
                <p className="text-sm text-black">Schedule your waste collection with ease.</p>
              </div>
              {/* Feature Card 2 */}
              <div className="bg-white bg-opacity-20 p-4 rounded-lg backdrop-blur-sm">
                <img src="./search.png" alt="search" className='w-[48px] h-[44px]' />
                <h3 className="font-bold text-black">Track Impact</h3>
                <p className="text-sm text-black">Measure how you’re helping the planet.</p>
              </div>
              {/* Feature Card 3 */}
              <div className="bg-white bg-opacity-20 p-4 rounded-lg backdrop-blur-sm">
                <img src="./hands.png" alt="hands" className='w-[48px] h-[44px]' />
                <h3 className="font-bold text-black">Volunteer</h3>
                <p className="text-sm text-black">Together, let’s power the recycling movement.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel: Registration Form */}
        <div className="w-full lg:w-1/2 p-8 lg:p-12 bg-gray-50 flex flex-col justify-center">
          {/* Login/Register Toggle */}
          <div className="flex bg-gray-200 rounded-lg p-1 w-full mb-4 max-w-sm mx-auto">
            <button className="w-1/2 p-2 rounded-md text-gray-600 font-semibold">Login</button>
            <button className="w-1/2 p-2 rounded-md bg-white shadow-md text-[#4f685b] font-bold">Register</button>
          </div>

          {/* Form Header */}
          <div className="mb-4">
            <h2 className="text-2xl font-bold text-gray-800">Create a new account</h2>
            <p className="text-gray-500">Fill in your details to join WasteZero</p>
          </div>

          {/* Form Fields */}
          {error && (
            <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg">
              {error}
            </div>
          )}

          {success && (
            <div className="mb-4 p-3 bg-green-100 border border-green-400 text-green-700 rounded-lg">
              Registration successful! Welcome to WasteZero!
            </div>
          )}

          <form className="space-y-4" onSubmit={handleSubmit}>
            {/* Full Name and Email */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#588157] focus:outline-none text-black placeholder-gray-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Your email"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#588157] focus:outline-none text-black placeholder-gray-500"
                  required
                />
              </div>
            </div>

            {/* Location */}
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Location</label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="Your location"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#588157] focus:outline-none text-black placeholder-gray-500"
                required
              />
            </div>

            {/* Password and Confirm Password */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="relative">
                <label className="block text-sm font-medium text-gray-600 mb-1">Password</label>
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Create a password"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#588157] focus:outline-none text-black placeholder-gray-500"
                  required
                />
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pt-6">
                  {showPassword ? <EyeOffIcon onClick={() => setShowPassword(false)} /> : <EyeIcon onClick={() => setShowPassword(true)} />}
                </div>
              </div>
              <div className="relative">
                <label className="block text-sm font-medium text-gray-600 mb-1">Confirm Password</label>
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm your password"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#588157] focus:outline-none text-black placeholder-gray-500"
                  required
                />
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pt-6">
                  {showConfirmPassword ? <EyeOffIcon onClick={() => setShowConfirmPassword(false)} /> : <EyeIcon onClick={() => setShowConfirmPassword(true)} />}
                </div>
              </div>
            </div>
            <p className="text-xs text-gray-500 !mt-1">*Password must be at least 6 characters long</p>

            {/* Role Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Role</label>
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-[#588157] focus:outline-none appearance-none text-black"
                required
              >
                <option value="volunteer">Volunteer</option>
                <option value="NGO">NGO</option>
              </select>
            </div>

            {/* Bio */}
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Bio (Optional)</label>
              <textarea
                name="bio"
                value={formData.bio}
                onChange={handleChange}
                placeholder="Tell us about yourself..."
                rows="3"
                maxLength="400"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#588157] focus:outline-none text-black placeholder-gray-500"
              />
            </div>

            {/* Terms of Service */}
            <div className="flex items-center gap-3">
              <input type="checkbox" id="terms" className="h-4 w-4 rounded border-gray-300 text-[#588157] focus:ring-[#588157]" required />
              <label htmlFor="terms" className="text-sm text-gray-600">
                I agree to the <a href="#" className="font-semibold text-gray-800 hover:underline">Terms of Service</a> and <a href="#" className="font-semibold text-gray-800 hover:underline">Privacy Policy</a>.
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#4f685b] text-white font-bold p-3 rounded-lg hover:bg-[#455c51] transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>

          {/* Sign In Link */}
          <p className="text-center text-sm text-gray-600 mt-6">
            Already have an account? <a href="#" className="font-semibold text-gray-800 hover:underline">Sign in</a>
          </p>
        </div>
      </div>
    </div>
  );
}
