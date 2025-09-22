import { Github } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.8 }}
      className="w-full max-w-4xl mx-auto px-6 py-12 mt-16 border-t border-border"
    >
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-inter text-muted-foreground text-center sm:text-left">
          © {currentYear} Herodot • One Minute Historical Curiosities
        </p>

        <Button
          variant="ghost"
          size="sm"
          asChild
          className="font-inter hover:bg-accent/20 hover:text-accent transition-colors"
        >
          <a
            href="https://herodot.hr"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2"
          >
            Visit herodot.hr
          </a>
        </Button>
      </div>
    </motion.footer>
  );
};