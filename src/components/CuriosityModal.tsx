import { ExternalLink, X, Clock, BookOpen } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Curiosity } from "@/data/curiosities";

interface CuriosityModalProps {
  curiosity: Curiosity | null;
  isOpen: boolean;
  onClose: () => void;
}

export const CuriosityModal = ({ curiosity, isOpen, onClose }: CuriosityModalProps) => {
  if (!curiosity) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-3xl max-h-[90vh] bg-card/95 backdrop-blur-md border border-border/50 shadow-2xl shadow-accent/10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="h-full"
        >
          <DialogHeader className="space-y-4 pb-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-full bg-accent/15">
                <BookOpen className="w-5 h-5 text-accent" />
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="w-4 h-4" />
                <span className="font-medium">One Minute Read</span>
              </div>
            </div>

            <DialogTitle className="font-playfair text-2xl md:text-3xl text-foreground leading-tight">
              {curiosity.title}
            </DialogTitle>

            <DialogDescription className="font-inter text-muted-foreground text-base leading-relaxed">
              {curiosity.summary}
            </DialogDescription>
          </DialogHeader>

          <ScrollArea className="max-h-[60vh] pr-6">
            <div className="space-y-6">
              <div className="flex flex-wrap gap-2">
                {curiosity.tags.map((tag) => (
                  <Badge
                    key={tag}
                    variant="outline"
                    className="font-inter bg-background/50 text-accent border-accent/30 hover:bg-accent/10 transition-colors"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>

              <Separator className="bg-border/50" />

              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <div className="w-1 h-6 bg-accent rounded-full"></div>
                  <h4 className="font-playfair font-bold text-xl text-accent">
                    The Full Story
                  </h4>
                </div>

                <div className="pl-6 border-l-2 border-accent/20">
                  <p className="font-inter text-foreground leading-relaxed text-base md:text-lg">
                    {curiosity.explanation}
                  </p>
                </div>
              </div>

              {curiosity.readMoreLink && (
                <>
                  <Separator className="bg-border/50" />
                  <div className="flex justify-center pt-2">
                    <Button
                      variant="default"
                      size="lg"
                      asChild
                      className="font-inter bg-accent text-accent-foreground hover:bg-accent/90 transition-all duration-200 shadow-lg hover:shadow-xl"
                    >
                      <a
                        href={curiosity.readMoreLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2"
                      >
                        <ExternalLink className="w-4 h-4" />
                        Explore Further
                      </a>
                    </Button>
                  </div>
                </>
              )}
            </div>
          </ScrollArea>
        </motion.div>
      </DialogContent>
    </Dialog>
  );
};