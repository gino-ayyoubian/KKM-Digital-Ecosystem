import React from 'react';
import { motion } from 'motion/react';

interface AnimatedLogoProps {
  className?: string;
}

export function AnimatedLogo({ className = '' }: AnimatedLogoProps) {
  return (
    <div className={`flex items-center justify-center ${className}`}>
      <motion.svg 
        viewBox="0 0 100 100" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg" 
        className="w-full h-full drop-shadow-md"
        initial="hidden"
        animate="visible"
      >
        <defs>
          <linearGradient id="orangeSphereAnim" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFC107" />
            <stop offset="100%" stopColor="#FF7B00" />
          </linearGradient>
          <linearGradient id="blueDarkAnim" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#003380" />
            <stop offset="100%" stopColor="#0055B3" />
          </linearGradient>
          <linearGradient id="blueLightAnim" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0077D9" />
            <stop offset="100%" stopColor="#00BFFF" />
          </linearGradient>
        </defs>
        
        {/* Dark blue bottom/right crescent */}
        <motion.path 
          d="M22 55 C22 75 38 92 58 92 C75 92 88 80 92 62 C94 52 90 42 85 35 C88 45 85 60 75 72 C62 88 38 85 30 70 C25 60 25 50 28 40 C24 45 22 50 22 55 Z" 
          fill="url(#blueDarkAnim)"
          variants={{
            hidden: { opacity: 0, pathLength: 0, scale: 0.8, originX: 0.5, originY: 0.5 },
            visible: { 
              opacity: 1, 
              pathLength: 1, 
              scale: 1,
              transition: { duration: 1.5, ease: "easeInOut" }
            }
          }}
        />
        
        {/* Light blue left/top flames */}
        <motion.path 
          d="M22 55 C20 35 35 15 52 5 C45 18 38 30 42 48 C45 32 52 20 62 12 C55 25 48 38 50 55 C52 68 60 75 68 75 C50 80 32 72 28 55 C26 45 28 35 32 25 C25 35 22 45 22 55 Z" 
          fill="url(#blueLightAnim)"
          variants={{
            hidden: { opacity: 0, pathLength: 0, scale: 0.8, originX: 0.5, originY: 0.5 },
            visible: { 
              opacity: 1, 
              pathLength: 1, 
              scale: 1,
              transition: { duration: 1.5, ease: "easeInOut", delay: 0.2 }
            }
          }}
        />
        
        {/* Orange Sphere */}
        <motion.circle 
          cx="60" 
          cy="58" 
          r="16" 
          fill="url(#orangeSphereAnim)"
          variants={{
            hidden: { opacity: 0, scale: 0, y: 20 },
            visible: { 
              opacity: 1, 
              scale: 1, 
              y: 0,
              transition: { 
                type: "spring",
                stiffness: 100,
                damping: 10,
                delay: 0.8 
              }
            }
          }}
          animate={{
            y: [0, -4, 0],
            boxShadow: ["0px 0px 0px rgba(255,123,0,0)", "0px 0px 20px rgba(255,123,0,0.6)", "0px 0px 0px rgba(255,123,0,0)"]
          }}
          transition={{
            duration: 3,
            ease: "easeInOut",
            repeat: Infinity,
            repeatType: "reverse",
            delay: 2 // Start floating after initial entrance
          }}
        />
      </motion.svg>
    </div>
  );
}
