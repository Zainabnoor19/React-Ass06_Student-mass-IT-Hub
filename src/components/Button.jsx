import React from 'react';

const Button = ({ children, onClick, type = "button", variant = "primary", className = "" }) => {
  const baseStyles = "px-6 py-2.5 rounded-lg font-bold transition-all duration-300 shadow-md active:scale-95";
  
  // Saylani Blue and Green Variants
  const variants = {
    primary: "bg-[#0066b3] text-white hover:bg-[#005291]",
    secondary: "bg-[#8dc63f] text-white hover:bg-[#7ab332]",
    outline: "border-2 border-[#0066b3] text-[#0066b3] hover:bg-blue-50"
  };

  return (
    <button 
      type={type} 
      onClick={onClick} 
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;