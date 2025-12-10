import React from 'react';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface BentoItemProps {
  children: React.ReactNode;
  className?: string;
  span?: string; // col-span-x row-span-y
  delay?: number;
}

export const BentoItem: React.FC<BentoItemProps> = ({ 
  children, 
  className, 
  span = "", 
  delay = 0 
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: delay }}
      whileHover={{ scale: 1.02 }}
      className={twMerge(
        "glass-card rounded-3xl overflow-hidden relative group", 
        span, 
        className
      )}
    >
      {children}
    </motion.div>
  );
};

