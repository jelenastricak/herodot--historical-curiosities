import { motion } from "framer-motion";
import herodotLogo from "@/assets/herodot-logo.png";

interface HerodotLogoProps {
  className?: string;
}

export const HerodotLogo = ({ className = "" }: HerodotLogoProps) => {
  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`${className}`}
    >
      <div className="flex flex-col items-center">
        <img
          src={herodotLogo}
          alt="Herodot Logo"
          className="w-24 h-24 object-contain mb-2"
        />
        <h2 className="font-playfair text-3xl font-bold text-foreground">
          Herodot
        </h2>
      </div>
    </motion.div>
  );
};