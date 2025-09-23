import { motion } from "framer-motion";
import { HerodotLogo } from "./HerodotLogo";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { BookOpen, Clock, Star } from "lucide-react";

export const Header = () => {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="w-full max-w-5xl mx-auto px-6 py-16 text-center"
    >
      <div className="flex flex-col items-center space-y-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-col items-center space-y-4"
        >
          <HerodotLogo className="mb-4" />

          <div className="flex items-center gap-3">
            <Badge variant="outline" className="bg-accent/10 text-accent border-accent/30 px-3 py-1">
              <BookOpen className="w-3 h-3 mr-1" />
              Educational
            </Badge>
            <Badge variant="outline" className="bg-accent/10 text-accent border-accent/30 px-3 py-1">
              <Clock className="w-3 h-3 mr-1" />
              One Minute
            </Badge>
            <Badge variant="outline" className="bg-accent/10 text-accent border-accent/30 px-3 py-1">
              <Star className="w-3 h-3 mr-1" />
              21 Stories
            </Badge>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-6"
        >
          <h1 className="font-playfair text-4xl md:text-6xl font-bold text-foreground leading-tight">
            One Minute Historical
            <span className="block text-accent">Curiosities</span>
          </h1>

          <Separator className="w-24 mx-auto bg-accent/30" />

          <p className="font-inter text-lg md:text-xl text-muted-foreground max-w-3xl leading-relaxed mx-auto">
            Discover fascinating bite-sized stories from history — each carefully curated
            to be <span className="text-accent font-medium">educational, engaging, and surprising</span>.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center gap-4 pt-4"
        >
          <Button
            variant="outline"
            size="lg"
            asChild
            className="bg-background/50 border-accent/30 text-accent hover:bg-accent/10 hover:border-accent/50 transition-all duration-200"
          >
            <a href="https://herodot.hr" target="_blank" rel="noopener noreferrer">
              Visit Herodot.hr
            </a>
          </Button>

          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="w-4 h-4" />
            <span>Scroll down to explore 21 fascinating stories</span>
          </div>
        </motion.div>
      </div>
    </motion.header>
  );
};