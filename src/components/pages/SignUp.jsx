import { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import gsap from 'gsap';
import config from "../../config";

const SignupForm = () => {
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    confirmPassword: '',
    email: '',
    phoneNumber: '',
    role: 'CUSTOMER'
  });

  const [step, setStep] = useState(1); // 1 = basic info, 2 = security & role
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const formRef = useRef(null);
  const titleRef = useRef(null);
  const inputsRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline();
    tl.fromTo(
      titleRef.current,
      { opacity: 0, y: -20 },
      { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }
    )
      .fromTo(
        inputsRef.current?.children || [],
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.3, stagger: 0.15, ease: "power2.out" },
        "-=0.3"
      )
      .fromTo(
        buttonRef.current,
        { opacity: 0, scale: 0.9 },
        { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(1.7)" },
        "-=0.2"
      );
  }, [step]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const validateCurrentStep = () => {
    if (step === 1) {
      if (formData.username.length < 3) {
        setError('Username must be at least 3 characters');
        return false;
      }
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
        setError('Please enter a valid email address');
        return false;
      }
      const phoneRegex = /^\d{10}$/;
      if (!phoneRegex.test(formData.phoneNumber)) {
        setError('Please enter a valid 10-digit phone number');
        return false;
      }
      return true;
    }

    if (step === 2) {
      if (formData.password.length < 6) {
        setError('Password must be at least 6 characters');
        return false;
      }
      if (formData.password !== formData.confirmPassword) {
        setError('Passwords do not match');
        return false;
      }
      return true;
    }

    return true;
  };

  const handleNext = () => {
    setError('');
    if (!validateCurrentStep()) {
      gsap.to(formRef.current, {
        x: [-5, 5, -5, 5, 0],
        duration: 0.4
      });
      return;
    }
    setStep(2);
  };

  const handleBack = () => {
    setError('');
    setStep(1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!validateCurrentStep()) {
      gsap.to(formRef.current, {
        x: [-5, 5, -5, 5, 0],
        duration: 0.4
      });
      return;
    }

    setIsLoading(true);

    try {
      gsap.to(buttonRef.current, {
        backgroundColor: '#4F46E5',
        duration: 0.3
      });

      const userData = {
        username: formData.username,
        password: formData.password,
        email: formData.email,
        phoneNumber: formData.phoneNumber,
        role: formData.role
      };

      const response = await axios.post(`${config.baseURL}/api/user/add`, userData);

      localStorage.setItem('user', JSON.stringify(response.data));
      localStorage.setItem('token', response.data.token);

      setSuccess(true);

      gsap.to(formRef.current, {
        y: -10,
        opacity: 0,
        duration: 0.5,
        onComplete: () => {
          gsap.to(formRef.current, {
            y: 0,
            opacity: 1,
            duration: 0.5,
            delay: 0.2
          });
        }
      });

    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
      gsap.to(buttonRef.current, {
        backgroundColor: '#EF4444',
        x: [-5, 5, -5, 5, 0],
        duration: 0.5
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-gray-100">
      {/* Left: multi-step form */}
      <div className="flex items-center justify-center w-full lg:w-1/2 px-4 py-10">
        <div
          ref={formRef}
          className="w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-lg"
        >
          <div ref={titleRef}>
            <h2 className="mt-4 text-3xl font-extrabold text-center text-gray-900">
              Create your account
            </h2>
            <p className="mt-2 text-sm text-center text-gray-600">
              Already have an account?{' '}
              <a href="/login" className="font-medium text-indigo-600 hover:text-indigo-500">
                Sign in
              </a>
            </p>

            {/* Step indicator */}
            <div className="mt-4 flex items-center justify-center space-x-2">
              <div className={`h-2 w-10 rounded-full ${step === 1 ? 'bg-indigo-600' : 'bg-gray-300'}`} />
              <div className={`h-2 w-10 rounded-full ${step === 2 ? 'bg-indigo-600' : 'bg-gray-300'}`} />
            </div>
            <p className="mt-1 text-xs text-center text-gray-500">
              Step {step} of 2
            </p>
          </div>

          <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
            <div ref={inputsRef} className="space-y-5">
              {step === 1 && (
                <>
                  {/* Username */}
                  <div>
                    <label htmlFor="username" className="block text-sm font-medium text-gray-700">
                      Username
                    </label>
                    <input
                      id="username"
                      name="username"
                      type="text"
                      autoComplete="username"
                      required
                      value={formData.username}
                      onChange={handleChange}
                      className="block w-full px-3 py-2 mt-1 placeholder-gray-400 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                      Email address
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="block w-full px-3 py-2 mt-1 placeholder-gray-400 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                    />
                  </div>

                  {/* Phone Number */}
                  <div>
                    <label htmlFor="phoneNumber" className="block text-sm font-medium text-gray-700">
                      Phone Number
                    </label>
                    <input
                      id="phoneNumber"
                      name="phoneNumber"
                      type="tel"
                      autoComplete="tel"
                      required
                      value={formData.phoneNumber}
                      onChange={handleChange}
                      placeholder="10-digit number"
                      className="block w-full px-3 py-2 mt-1 placeholder-gray-400 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                    />
                  </div>
                </>
              )}

              {step === 2 && (
                <>
                  {/* Password */}
                  <div>
                    <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                      Password
                    </label>
                    <input
                      id="password"
                      name="password"
                      type="password"
                      autoComplete="new-password"
                      required
                      value={formData.password}
                      onChange={handleChange}
                      className="block w-full px-3 py-2 mt-1 placeholder-gray-400 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                    />
                  </div>

                  {/* Confirm Password */}
                  <div>
                    <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700">
                      Confirm Password
                    </label>
                    <input
                      id="confirmPassword"
                      name="confirmPassword"
                      type="password"
                      autoComplete="new-password"
                      required
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      className="block w-full px-3 py-2 mt-1 placeholder-gray-400 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                    />
                  </div>

                  {/* Role Selection */}
                  <div>
                    <label htmlFor="role" className="block text-sm font-medium text-gray-700">
                      Role
                    </label>
                    <select
                      id="role"
                      name="role"
                      value={formData.role}
                      onChange={handleChange}
                      className="block w-full px-3 py-2 mt-1 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                    >
                      <option value="CUSTOMER">User</option>
                      <option value="ADMIN">Admin</option>
                    </select>
                  </div>
                </>
              )}
            </div>

            {error && (
              <div className="p-3 text-sm text-red-700 bg-red-100 rounded-md">
                {error}
              </div>
            )}

            {success && (
              <div className="p-3 text-sm text-green-700 bg-green-100 rounded-md">
                Registration successful! You can now sign in.
              </div>
            )}

            <div className="flex items-center justify-between space-x-3">
              {step === 2 && (
                <button
                  type="button"
                  onClick={handleBack}
                  className="w-1/3 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                  Back
                </button>
              )}

              <button
                ref={buttonRef}
                type={step === 1 ? "button" : "submit"}
                disabled={isLoading}
                onClick={step === 1 ? handleNext : undefined}
                className={`${
                  step === 1 ? 'w-full' : 'w-2/3'
                } flex justify-center px-4 py-2 text-sm font-medium text-white bg-indigo-600 border border-transparent rounded-md shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50`}
              >
                {isLoading && step === 2 ? (
                  <svg className="w-5 h-5 mr-3 -ml-1 text-white animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                ) : step === 1 ? 'Next' : 'Create Account'}
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Right: hotel image */}
      <div className="hidden lg:block w-full lg:w-1/2">
        <img
          src="https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg"
          alt="Hotel"
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
};

export default SignupForm;
