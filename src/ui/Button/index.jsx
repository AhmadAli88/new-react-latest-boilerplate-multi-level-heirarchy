import React from "react";



const Button = ({
  children,
  type = "button",
  variant = "primary",
  size = "md",
  disabled = false,
  loading = false,
  onClick,
  className = "",
  ...props
}) => {
  const baseClasses = "relative flex justify-center items-center font-medium rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed";

  const variants = {
    primary: "bg-gradient-to-r from-[#60a5fa] to-[#60a5fa]  transition-transform duration-300 ease-in-out hover:scale-105  border border-[#60a5fa]/80 text-[#fff] ",
    secondary: "bg-[#000] text-white transition-transform duration-300 ease-in-out hover:scale-105 border-2 [border-image:radial-gradient(circle,rgba(96,165,250,0.8)_70%,rgba(59,130,246,0.8)_100%)_1]",
    // danger: "text-white bg-red-600 hover:bg-red-700 focus:ring-red-500 border border-transparent",
    // success: "text-white bg-green-600 hover:bg-green-700 focus:ring-green-500 border border-transparent",
    // outline: "text-gray-700 bg-white hover:bg-gray-50 focus:ring-gray-500 border border-gray-300",
  };

  const sizes = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2 text-sm max-xl:px-3 max-xl:py-1.5",
    lg: "px-6 py-3 text-base max-xl:px-4 max-xl:py-2",
    xl: "px-8 py-4 text-lg ",
  };

  const variantClasses = variants[variant] || variants.primary;
  const sizeClasses = sizes[size] || sizes.md;

  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      className={`${baseClasses} ${variantClasses} ${sizeClasses} ${className}`}
      {...props}
    >
     
       
    
        {children}
   
    </button>
  );
};

export default Button;