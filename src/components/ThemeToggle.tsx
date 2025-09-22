import { useState, useEffect } from "react";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export const ThemeToggle = () => {
  const [isInkParchment, setIsInkParchment] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "ink-parchment") {
      setIsInkParchment(true);
      document.documentElement.classList.add("ink-parchment");
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = !isInkParchment;
    setIsInkParchment(newTheme);
    
    if (newTheme) {
      document.documentElement.classList.add("ink-parchment");
      localStorage.setItem("theme", "ink-parchment");
    } else {
      document.documentElement.classList.remove("ink-parchment");
      localStorage.setItem("theme", "herodot");
    }
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      className="relative overflow-hidden hover:bg-accent/10 transition-colors"
      aria-label={`Switch to ${isInkParchment ? 'Herodot' : 'Ink & Parchment'} theme`}
    >
      <motion.div
        initial={false}
        animate={{ rotate: isInkParchment ? 180 : 0 }}
        transition={{ duration: 0.3 }}
        className="relative"
      >
        {isInkParchment ? (
          <Sun className="h-5 w-5" />
        ) : (
          <Moon className="h-5 w-5" />
        )}
      </motion.div>
    </Button>
  );
};