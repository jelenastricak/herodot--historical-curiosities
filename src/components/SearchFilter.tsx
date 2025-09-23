import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Filter, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Curiosity } from "@/data/curiosities";

interface SearchFilterProps {
  curiosities: Curiosity[];
  onFilterChange: (filtered: Curiosity[]) => void;
}

export const SearchFilter = ({ curiosities, onFilterChange }: SearchFilterProps) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Get all unique tags
  const allTags = Array.from(
    new Set(curiosities.flatMap(c => c.tags))
  ).sort();

  // Filter curiosities based on search and tags
  const filterCuriosities = (search: string, tags: string[]) => {
    return curiosities.filter(curiosity => {
      const matchesSearch = search === "" ||
        curiosity.title.toLowerCase().includes(search.toLowerCase()) ||
        curiosity.summary.toLowerCase().includes(search.toLowerCase()) ||
        curiosity.explanation.toLowerCase().includes(search.toLowerCase());

      const matchesTags = tags.length === 0 ||
        tags.some(tag => curiosity.tags.includes(tag));

      return matchesSearch && matchesTags;
    });
  };

  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
    const filtered = filterCuriosities(value, selectedTags);
    onFilterChange(filtered);
  };

  const handleTagToggle = (tag: string) => {
    const newSelectedTags = selectedTags.includes(tag)
      ? selectedTags.filter(t => t !== tag)
      : [...selectedTags, tag];

    setSelectedTags(newSelectedTags);
    const filtered = filterCuriosities(searchTerm, newSelectedTags);
    onFilterChange(filtered);
  };

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedTags([]);
    onFilterChange(curiosities);
  };

  const hasActiveFilters = searchTerm !== "" || selectedTags.length > 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="mb-8 space-y-4"
    >
      {/* Search Bar */}
      <div className="relative max-w-md mx-auto">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search historical curiosities..."
          value={searchTerm}
          onChange={(e) => handleSearchChange(e.target.value)}
          className="pl-10 bg-card/50 border-border/50 focus:border-accent/50 transition-colors"
        />
      </div>

      {/* Filter Toggle */}
      <div className="flex justify-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setIsFilterOpen(!isFilterOpen)}
          className="bg-background/50 border-border/50 hover:bg-accent/10 hover:border-accent/40"
        >
          <Filter className="w-4 h-4 mr-2" />
          Filter by Tags
          {selectedTags.length > 0 && (
            <Badge variant="secondary" className="ml-2 bg-accent/20 text-accent">
              {selectedTags.length}
            </Badge>
          )}
        </Button>

        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearFilters}
            className="text-muted-foreground hover:text-accent"
          >
            <X className="w-4 h-4 mr-1" />
            Clear
          </Button>
        )}
      </div>

      {/* Tag Filter Panel */}
      <AnimatePresence>
        {isFilterOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="bg-card/30 border border-border/30 rounded-lg p-6 space-y-4">
              <div className="text-center">
                <h4 className="font-playfair font-semibold text-foreground mb-2">
                  Filter by Historical Period & Theme
                </h4>
                <Separator className="w-24 mx-auto bg-accent/30" />
              </div>

              <div className="flex flex-wrap gap-2 justify-center max-w-2xl mx-auto">
                {allTags.map((tag) => (
                  <motion.div
                    key={tag}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Badge
                      variant={selectedTags.includes(tag) ? "default" : "outline"}
                      className={`cursor-pointer transition-all duration-200 ${
                        selectedTags.includes(tag)
                          ? "bg-accent text-accent-foreground hover:bg-accent/90"
                          : "bg-background/50 text-muted-foreground border-border/50 hover:bg-accent/10 hover:text-accent hover:border-accent/40"
                      }`}
                      onClick={() => handleTagToggle(tag)}
                    >
                      {tag}
                    </Badge>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};