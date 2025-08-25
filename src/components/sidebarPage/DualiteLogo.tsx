import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

interface AILogoProps {
  variant?: "default" | "compact" | "extended";
  showAnimation?: boolean;
  className?: string;
}

const AILogo: React.FC<AILogoProps> = ({
  variant = "default",
  showAnimation = true,
  className = "",
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [pulseActive, setPulseActive] = useState(false);

  // Subtle pulse animation every 3 seconds
  useEffect(() => {
    if (!showAnimation) return;

    const interval = setInterval(() => {
      setPulseActive(true);
      setTimeout(() => setPulseActive(false), 800);
    }, 3000);

    return () => clearInterval(interval);
  }, [showAnimation]);

  const logoVariants = {
    initial: { scale: 1 },
    hover: {
      scale: 1.05,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 25,
      },
    },
    tap: { scale: 0.98 },
  };

  const orbVariants = {
    initial: { rotate: 0 },
    animate: {
      rotate: isHovered ? 360 : 0,
      scale: pulseActive ? [1, 1.1, 1] : 1,
      transition: {
        rotate: { duration: 2, ease: "easeInOut" },
        scale: { duration: 0.8, ease: "easeInOut" },
      },
    },
  };

  const neuralVariants = {
    initial: { pathLength: 0, opacity: 0 },
    animate: {
      pathLength: 1,
      opacity: 0.6,
      transition: {
        duration: 1.5,
        ease: "easeInOut",
        delay: 0.2,
      },
    },
  };

  // Compact version
  if (variant === "compact") {
    return (
      <motion.div
        className={`flex items-center justify-center ${className}`}
        variants={logoVariants}
        initial="initial"
        whileHover="hover"
        whileTap="tap"
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
      >
        <div className="relative w-10 h-10">
          {/* Main container */}
          <motion.div
            className="w-full h-full rounded-lg bg-gradient-to-br from-indigo-500 via-purple-600 to-blue-600 shadow-lg relative overflow-hidden"
            variants={orbVariants}
            initial="initial"
            animate="animate"
          >
            {/* Neural network pattern */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 40 40">
              <defs>
                <linearGradient
                  id="neuralGradient"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="rgba(255,255,255,0.8)" />
                  <stop offset="100%" stopColor="rgba(255,255,255,0.3)" />
                </linearGradient>
              </defs>

              {/* Neural connections */}
              <motion.path
                d="M8,12 Q20,8 32,16 M8,20 Q20,24 32,20 M8,28 Q20,32 32,24"
                stroke="url(#neuralGradient)"
                strokeWidth="1"
                fill="none"
                variants={neuralVariants}
                initial="initial"
                animate="animate"
              />

              {/* Nodes */}
              <circle cx="8" cy="12" r="2" fill="rgba(255,255,255,0.9)" />
              <circle cx="8" cy="20" r="2" fill="rgba(255,255,255,0.9)" />
              <circle cx="8" cy="28" r="2" fill="rgba(255,255,255,0.9)" />
              <circle cx="32" cy="16" r="2" fill="rgba(255,255,255,0.9)" />
              <circle cx="32" cy="20" r="2" fill="rgba(255,255,255,0.9)" />
              <circle cx="32" cy="24" r="2" fill="rgba(255,255,255,0.9)" />
              <circle cx="20" cy="20" r="3" fill="rgba(255,255,255,1)" />
            </svg>

            {/* Shine effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full"
              animate={{
                x: isHovered ? 200 : -100,
              }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
            />
          </motion.div>
        </div>
      </motion.div>
    );
  }

  // Default + Extended version
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <motion.div
        className="relative"
        variants={logoVariants}
        initial="initial"
        whileHover="hover"
        whileTap="tap"
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
      >
        <div className="relative w-12 h-12">
          {/* Outer glow ring */}
          <motion.div
            className="absolute inset-0 rounded-xl bg-gradient-to-br from-indigo-400/20 to-purple-600/20 blur-sm"
            animate={{
              scale: pulseActive ? [1, 1.2, 1] : 1,
              opacity: pulseActive ? [0.5, 0.8, 0.5] : 0.5,
            }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          />

          {/* Main logo container */}
          <motion.div
            className="relative w-full h-full rounded-xl bg-gradient-to-br from-indigo-500 via-purple-600 to-blue-600 shadow-xl overflow-hidden"
            variants={orbVariants}
            initial="initial"
            animate="animate"
          >
            {/* Glass morphism overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/25 via-white/5 to-transparent" />

            {/* Neural network SVG */}
            <svg
              className="absolute inset-0 w-full h-full p-2"
              viewBox="0 0 48 48"
            >
              <defs>
                <linearGradient
                  id="neuralGradientLarge"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="rgba(255,255,255,0.9)" />
                  <stop offset="100%" stopColor="rgba(255,255,255,0.4)" />
                </linearGradient>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                  <feMerge>
                    <feMergeNode in="coloredBlur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Neural network connections */}
              <motion.path
                d="M10,14 Q24,10 38,18 M10,24 Q24,28 38,24 M10,34 Q24,38 38,30"
                stroke="url(#neuralGradientLarge)"
                strokeWidth="1.5"
                fill="none"
                variants={neuralVariants}
                initial="initial"
                animate="animate"
                style={{ filter: "url(#glow)" }}
              />

              {/* Additional connections */}
              <motion.path
                d="M10,14 L10,24 L10,34 M38,18 L38,24 L38,30 M10,24 L24,24 L38,24"
                stroke="url(#neuralGradientLarge)"
                strokeWidth="1"
                fill="none"
                variants={neuralVariants}
                initial="initial"
                animate="animate"
                opacity="0.6"
              />

              {/* Input layer nodes */}
              <circle
                cx="10"
                cy="14"
                r="2.5"
                fill="rgba(255,255,255,0.95)"
                style={{ filter: "url(#glow)" }}
              />
              <circle
                cx="10"
                cy="24"
                r="2.5"
                fill="rgba(255,255,255,0.95)"
                style={{ filter: "url(#glow)" }}
              />
              <circle
                cx="10"
                cy="34"
                r="2.5"
                fill="rgba(255,255,255,0.95)"
                style={{ filter: "url(#glow)" }}
              />

              {/* Output layer nodes */}
              <circle
                cx="38"
                cy="18"
                r="2.5"
                fill="rgba(255,255,255,0.95)"
                style={{ filter: "url(#glow)" }}
              />
              <circle
                cx="38"
                cy="24"
                r="2.5"
                fill="rgba(255,255,255,0.95)"
                style={{ filter: "url(#glow)" }}
              />
              <circle
                cx="38"
                cy="30"
                r="2.5"
                fill="rgba(255,255,255,0.95)"
                style={{ filter: "url(#glow)" }}
              />

              {/* Central processing node */}
              <circle
                cx="24"
                cy="24"
                r="4"
                fill="rgba(255,255,255,1)"
                style={{ filter: "url(#glow)" }}
              />
              <circle cx="24" cy="24" r="2" fill="rgba(147, 51, 234, 0.8)" />
            </svg>

            {/* Dynamic shine effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full rotate-12"
              animate={{
                x: isHovered ? 300 : -100,
              }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
            />
          </motion.div>
        </div>
      </motion.div>

      <div className="flex-1 min-w-0">
        <motion.h2
          className="text-xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent"
          initial={{ opacity: 0.8 }}
          animate={{ opacity: 1 }}
        >
          {variant === "extended" ? "Dianops AI" : "dianops"}
        </motion.h2>

        <div className="flex items-center gap-2 mt-1">
          <motion.p
            className="text-sm text-gray-500 dark:text-gray-400 font-medium"
            initial={{ opacity: 0.7 }}
            animate={{
              opacity: [0.7, 1, 0.7],
              transition: { duration: 3, repeat: Infinity, ease: "easeInOut" },
            }}
          >
            {variant === "extended" ? "Neural AI Assistant" : "AI Workspace"}
          </motion.p>

          {/* Status indicator */}
          <div className="flex items-center gap-1">
            <motion.div
              className="w-2 h-2 bg-emerald-400 rounded-full"
              animate={{
                boxShadow: [
                  "0 0 0 0 rgba(52, 211, 153, 0.7)",
                  "0 0 0 4px rgba(52, 211, 153, 0)",
                ],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeOut",
              }}
            />
            <span className="text-xs text-emerald-500 font-medium">Online</span>
          </div>
        </div>

        {variant === "extended" && (
          <motion.div
            className="mt-2 text-xs text-gray-400 dark:text-gray-500"
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            v2.1.0 • Neural Enhanced
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default AILogo;
