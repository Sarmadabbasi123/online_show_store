import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useAuth } from '../classes/AuthManager'
import { useRouter } from 'next/router'
import { toast } from 'react-toastify'
import Link from 'next/link'

const Signup = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        address: '',
        postalCode: ''
    });
    const [isLoading, setIsLoading] = useState(false);
    const { register } = useAuth();
    const router = useRouter();

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const validateForm = () => {
        if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword) {
            toast.error('Please fill in all required fields');
            return false;
        }

        if (formData.password !== formData.confirmPassword) {
            toast.error('Passwords do not match');
            return false;
        }

        if (formData.password.length < 6) {
            toast.error('Password must be at least 6 characters long');
            return false;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            toast.error('Please enter a valid email address');
            return false;
        }

        return true;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!validateForm()) {
            return;
        }

        setIsLoading(true);
        
        try {
            const userData = {
                name: formData.name,
                email: formData.email,
                password: formData.password,
                address: formData.address,
                postalCode: formData.postalCode
            };

            const result = await register(userData);
            
            if (result.success) {
                toast.success('Registration successful!');
                router.push('/');
            } else {
                toast.error(result.error || 'Registration failed');
            }
        } catch (error) {
            toast.error('An error occurred during registration');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <motion.div 
            initial={{ opacity: 0, scale: 1, y: -10 }} 
            animate={{ y: 0, opacity: 1, scale: 1 }} 
            transition={{ delay: 0, duration: .3, stiffness: 50 }} 
            className="flex flex-col justify-center items-center h-screen bg-gradient-to-t"
        >
            <div className="md:w-auto w-[90%] p-8 rounded-xl m-4 flex flex-col items-center shadow-lg border border-gray-400 opacity-90">
                <div className="text-xl cursor-pointer flex flex-col justify-center items-center mt-5 md:mt-0">
                    <h1 className="font-semibold text-3xl text-black m-2">SignUp</h1>
                </div>
                
                <form onSubmit={handleSubmit} className="flex flex-col justify-center items-center mt-10 md:mt-4 space-y-6 md:space-y-8 w-full">
                    <div className="w-full">
                        <div className="m-1 text-lg text-black text-semibold">Full Name *</div>
                        <input 
                            type="text" 
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            className="border-b border-black focus:outline-none text-black placeholder:opacity-50 font-semibold md:w-72 lg:w-[340px] bg-transparent w-full"
                            placeholder="Enter your full name"
                            required
                        />
                    </div>
                    <div className="w-full">
                        <div className="m-1 text-lg text-black text-semibold">Email *</div>
                        <input 
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            className="border-b border-black focus:outline-none text-black placeholder:opacity-50 font-semibold md:w-72 lg:w-[340px] bg-transparent w-full"
                            placeholder="Enter your email"
                            required
                        />
                    </div>
                    <div className="w-full">
                        <div className="m-1 text-lg text-black text-semibold">Password *</div>
                        <input 
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleInputChange}
                            className="border-b border-black focus:outline-none text-black placeholder:opacity-50 font-semibold md:w-72 lg:w-[340px] bg-transparent w-full"
                            placeholder="Enter your password"
                            required
                        />
                    </div>
                    <div className="w-full">
                        <div className="m-1 text-lg text-black text-semibold">Confirm Password *</div>
                        <input 
                            type="password"
                            name="confirmPassword"
                            value={formData.confirmPassword}
                            onChange={handleInputChange}
                            className="border-b border-black focus:outline-none text-black placeholder:opacity-50 font-semibold md:w-72 lg:w-[340px] bg-transparent w-full"
                            placeholder="Confirm your password"
                            required
                        />
                    </div>
                    <div className="w-full">
                        <div className="m-1 text-lg text-black text-semibold">Address</div>
                        <input 
                            type="text"
                            name="address"
                            value={formData.address}
                            onChange={handleInputChange}
                            className="border-b border-black focus:outline-none text-black placeholder:opacity-50 font-semibold md:w-72 lg:w-[340px] bg-transparent w-full"
                            placeholder="Enter your address"
                        />
                    </div>
                    <div className="w-full">
                        <div className="m-1 text-lg text-black text-semibold">Postal Code</div>
                        <input 
                            type="text"
                            name="postalCode"
                            value={formData.postalCode}
                            onChange={handleInputChange}
                            className="border-b border-black focus:outline-none text-black placeholder:opacity-50 font-semibold md:w-72 lg:w-[340px] bg-transparent w-full"
                            placeholder="Enter your postal code"
                        />
                    </div>
                </form>
                
                <div className="text-center mt-7">
                    <button
                        onClick={handleSubmit}
                        disabled={isLoading}
                        className={`uppercase px-24 md:px-[118px] lg:px-[140px] py-2 rounded-3xl text-white font-medium ${
                            isLoading ? 'bg-gray-400 cursor-not-allowed' : 'bg-black hover:bg-gray-800'
                        }`}
                    >
                        {isLoading ? 'Creating Account...' : 'Signup'}
                    </button>
                </div>
            </div>
            
            <div className="text-center my-6 flex flex-col">
                <Link href="/login" className="text-sm font-bold text-gray-400 hover:text-violet-500 m-1">
                    Already have an account? Login here
                </Link>
            </div>
        </motion.div>
    )
}

export default Signup