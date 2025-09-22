import { Clock } from "lucide-react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Curiosity } from "@/data/curiosities";

interface CuriosityCardProps {
  curiosity: Curiosity;
  index: number;
  onClick: () => void;
}

export const CuriosityCard = ({ curiosity, index, onClick }: CuriosityCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.5, 
        delay: index * 0.1,
        ease: "easeOut"
      }}
      whileHover={{ 
        scale: 1.02,
        transition: { duration: 0.2 }
      }}
      whileTap={{ scale: 0.98 }}
    >
      <Card
        className="group cursor-pointer h-full bg-card border border-border hover:shadow-lg transition-all duration-300 hover:border-accent/30"
        onClick={onClick}
      >
        <CardContent className="p-6 h-full flex flex-col">
          <div className="flex items-center gap-2 mb-3">
            <Clock className="w-5 h-5 text-accent group-hover:scale-110 transition-transform duration-200" />
            <span className="text-sm font-inter text-muted-foreground">One Minute</span>
          </div>

          <h3 className="font-playfair font-bold text-lg text-foreground mb-3 group-hover:text-accent transition-colors duration-200">
            {curiosity.title}
          </h3>

          <p className="font-inter text-muted-foreground mb-4 flex-grow leading-relaxed">
            {curiosity.summary}
          </p>

          <div className="flex flex-wrap gap-2 mt-auto">
            {curiosity.tags.map((tag) => (
              <Badge
                key={tag}
                variant="secondary"
                className="text-xs font-inter bg-secondary text-accent border-border hover:bg-accent/20 transition-colors"
              >
                {tag}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};