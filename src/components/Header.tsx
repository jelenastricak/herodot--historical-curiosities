import { motion } from "framer-motion";
import { HerodotLogo } from "./HerodotLogo";

export const Header = () => {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="w-full max-w-4xl mx-auto px-6 py-16 text-center"
    >
      <div className="flex flex-col items-center">
        <HerodotLogo className="mb-8" />
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-playfair text-4xl md:text-5xl font-bold text-foreground mb-6"
        >
          One Minute Historical Curiosities
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="font-inter text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed"
        >
          Bite-sized curiosities you've probably never heard about — each under a minute.
        </motion.p>
      </div>
    </motion.header>
  );
};