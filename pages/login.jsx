import Link from 'next/link'
import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useAuth } from '../classes/AuthManager'
import { useRouter } from 'next/router'
import { toast } from 'react-toastify'

const Login = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [isLoading, setIsLoading] = useState(false);
    const { login } = useAuth();
    const router = useRouter();

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!formData.email || !formData.password) {
            toast.error('Please fill in all fields');
            return;
        }

        setIsLoading(true);
        
        try {
            const result = await login(formData.email, formData.password);
            
            if (result.success) {
                toast.success('Login successful!');
                router.push('/');
            } else {
                toast.error(result.error || 'Login failed');
            }
        } catch (error) {
            toast.error('An error occurred during login');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <motion.div 
            initial={{ opacity: 0, scale: 1, y: -10 }} 
            animate={{ y: 0, opacity: 1, scale: 1 }} 
            transition={{ delay: 0, duration: .3, stiffness: 50 }} 
            className="flex flex-col justify-center items-center h-screen bg-white"
        >
            <div className="md:w-auto w-[90%] p-8 rounded-xl m-4 flex flex-col items-center shadow-lg border border-gray-400 opacity-90">
                <div className="text-xl cursor-pointer flex flex-col justify-center items-center mt-5 md:mt-0">
                    <h1 className="font-semibold text-3xl text-black m-2">Log In</h1>
                </div>
                
                <form onSubmit={handleSubmit} className="flex flex-col justify-center items-center mt-10 md:mt-4 space-y-6 md:space-y-8 w-full">
                    <div className="w-full">
                        <div className="m-1 text-lg text-black text-semibold">Email</div>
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
                        <div className="m-1 text-lg text-black text-semibold">Password</div>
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
                </form>
                
                <div className="text-center mt-7">
                    <button
                        onClick={handleSubmit}
                        disabled={isLoading}
                        className={`uppercase px-24 md:px-[118px] lg:px-[140px] py-2 rounded-full text-white font-medium ${
                            isLoading ? 'bg-gray-400 cursor-not-allowed' : 'bg-black hover:bg-gray-800'
                        }`}
                    >
                        {isLoading ? 'Logging in...' : 'Login'}
                    </button>
                </div>
            </div>
            
            <div className="text-center my-6 flex flex-col">
                <Link href="/forgotPassword" className="text-sm font-medium text-gray-400 hover:text-violet-500 m-1">
                    Forgot Password ?
                </Link>
                <Link href="/signup" className="text-sm font-bold text-gray-400 hover:text-violet-500 m-1">
                    Not a User? Create New Account
                </Link>
            </div>
        </motion.div>
    )
}

export default Login