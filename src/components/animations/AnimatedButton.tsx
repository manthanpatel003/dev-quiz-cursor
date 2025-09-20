"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ReactNode } from "react";

interface AnimatedButtonProps {
  children: ReactNode;
  className?: string;
  variant?:
    | "default"
    | "destructive"
    | "outline"
    | "secondary"
    | "ghost"
    | "link";
  size?: "default" | "sm" | "lg" | "icon";
  onClick?: () => void;
  disabled?: boolean;
  glowColor?: string;
}

export default function AnimatedButton({
  children,
  className = "",
  variant = "default",
  size = "default",
  onClick,
  disabled = false,
  glowColor = "rgba(59, 130, 246, 0.5)",
}: AnimatedButtonProps) {
  return (
    <motion.div
      className="relative inline-block"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <motion.div
        className="absolute inset-0 rounded-md blur-md opacity-0"
        style={{ backgroundColor: glowColor }}
        whileHover={{ opacity: 0.7, scale: 1.1 }}
        transition={{ duration: 0.3 }}
      />
      <Button
        variant={variant}
        size={size}
        className={`relative ${className} overflow-hidden`}
        onClick={onClick}
        disabled={disabled}
      >
        <motion.span
          className="relative z-10"
          initial={{ y: 0 }}
          whileHover={{ y: -1 }}
          transition={{ duration: 0.2 }}
        >
          {children}
        </motion.span>

        {/* Shimmer effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full"
          whileHover={{ translateX: "100%" }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        />
      </Button>
    </motion.div>
  );
}
