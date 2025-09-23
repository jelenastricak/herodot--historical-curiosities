import { motion } from "framer-motion";
import { Clock } from "lucide-react";

interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

export const LoadingSpinner = ({ size = "md", className = "" }: LoadingSpinnerProps) => {
  const sizeClasses = {
    sm: "w-4 h-4",
    md: "w-6 h-6",
    lg: "w-8 h-8"
  };

  return (
    <div className={`flex items-center justify-center ${className}`}>
      <motion.div
        animate={{ rotate: 360 }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "linear"
        }}
        className={`${sizeClasses[size]} text-accent`}
      >
        <Clock className="w-full h-full" />
      </motion.div>
    </div>
  );
};

export const CardLoadingSkeleton = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-card/30 border border-border/30 rounded-lg p-6 space-y-4"
    >
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 bg-accent/20 rounded-full animate-pulse"></div>
        <div className="w-24 h-4 bg-muted/50 rounded animate-pulse"></div>
      </div>

      <div className="space-y-2">
        <div className="w-3/4 h-6 bg-muted/50 rounded animate-pulse"></div>
        <div className="w-full h-4 bg-muted/30 rounded animate-pulse"></div>
        <div className="w-2/3 h-4 bg-muted/30 rounded animate-pulse"></div>
      </div>

      <div className="flex gap-2">
        <div className="w-16 h-6 bg-accent/20 rounded-full animate-pulse"></div>
        <div className="w-20 h-6 bg-accent/20 rounded-full animate-pulse"></div>
      </div>
    </motion.div>
  );
};