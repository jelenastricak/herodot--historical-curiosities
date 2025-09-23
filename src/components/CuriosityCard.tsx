import { Clock, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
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
        className="group cursor-pointer h-full bg-card/50 backdrop-blur-sm border border-border/50 hover:shadow-xl hover:shadow-accent/5 transition-all duration-300 hover:border-accent/40 hover:bg-card/80 overflow-hidden"
        onClick={onClick}
      >
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-full bg-accent/10 group-hover:bg-accent/20 transition-colors duration-200">
                <Clock className="w-4 h-4 text-accent group-hover:scale-110 transition-transform duration-200" />
              </div>
              <span className="text-sm font-inter font-medium text-muted-foreground">One Minute Read</span>
            </div>
            <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-accent group-hover:translate-x-1 transition-all duration-200" />
          </div>
        </CardHeader>

        <CardContent className="px-6 pb-4 flex-grow">
          <h3 className="font-playfair font-bold text-lg text-foreground mb-3 group-hover:text-accent transition-colors duration-200 leading-tight">
            {curiosity.title}
          </h3>

          <p className="font-inter text-muted-foreground leading-relaxed text-sm">
            {curiosity.summary}
          </p>
        </CardContent>

        <Separator className="mx-6 bg-border/50" />

        <CardFooter className="px-6 pt-4 pb-6">
          <div className="flex flex-wrap gap-1.5 w-full">
            {curiosity.tags.slice(0, 3).map((tag) => (
              <Badge
                key={tag}
                variant="outline"
                className="text-xs font-inter bg-background/50 text-accent border-accent/20 hover:bg-accent/10 hover:border-accent/40 transition-all duration-200"
              >
                {tag}
              </Badge>
            ))}
            {curiosity.tags.length > 3 && (
              <Badge
                variant="outline"
                className="text-xs font-inter bg-background/50 text-muted-foreground border-border/50"
              >
                +{curiosity.tags.length - 3} more
              </Badge>
            )}
          </div>
        </CardFooter>
      </Card>
    </motion.div>
  );
};