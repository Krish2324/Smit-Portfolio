import type React from 'react';
import { motion } from 'framer-motion';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  href?: string;
  onClick?: () => void;
  className?: string;
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  href,
  onClick,
  className = ''
}) => {
  const baseStyles = "px-6 py-3 rounded-lg font-medium transition-all duration-200 focus-ring inline-flex items-center gap-2";
  const variants = {
    primary: "bg-accent-600 hover:bg-accent-700 text-white shadow-lg shadow-accent-600/20 hover:shadow-xl hover:shadow-accent-600/30",
    secondary: "bg-white/5 hover:bg-white/10 text-foreground border border-white/10 hover:border-white/20"
  };

  const Component = motion.a;
  const props = href ? { href } : { as: 'button' as any, onClick };

  return (
    <Component
      {...props}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {children}
    </Component>
  );
};

export default Button;
