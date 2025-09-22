import { ExternalLink, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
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
      <DialogContent className="sm:max-w-2xl bg-card border-border">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.2 }}
        >
          <DialogHeader className="space-y-4 pb-4">
            <DialogTitle className="font-playfair text-2xl text-foreground pr-8">
              {curiosity.title}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            <div className="flex flex-wrap gap-2">
              {curiosity.tags.map((tag) => (
                <Badge
                  key={tag}
                  variant="secondary"
                  className="font-inter bg-secondary text-accent border-border"
                >
                  {tag}
                </Badge>
              ))}
            </div>

            <div className="space-y-4">
              <h4 className="font-playfair font-bold text-lg text-accent">
                One Minute Explanation
              </h4>
              <p className="font-inter text-muted-foreground leading-relaxed text-lg">
                {curiosity.explanation}
              </p>
            </div>

            {curiosity.readMoreLink && (
              <div className="pt-4 border-t border-border">
                <Button
                  variant="outline"
                  asChild
                  className="font-inter hover:bg-accent hover:text-accent-foreground transition-colors border-border"
                >
                  <a
                    href={curiosity.readMoreLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Read More
                  </a>
                </Button>
              </div>
            )}
          </div>
        </motion.div>
      </DialogContent>
    </Dialog>
  );
};