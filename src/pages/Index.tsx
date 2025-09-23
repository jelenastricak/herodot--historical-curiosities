import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Header } from "@/components/Header";
import { CuriosityCard } from "@/components/CuriosityCard";
import { CuriosityModal } from "@/components/CuriosityModal";
import { Footer } from "@/components/Footer";
import { SearchFilter } from "@/components/SearchFilter";
import { CardLoadingSkeleton } from "@/components/LoadingSpinner";
import { curiosities, Curiosity } from "@/data/curiosities";

const Index = () => {
  const [selectedCuriosity, setSelectedCuriosity] = useState<Curiosity | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filteredCuriosities, setFilteredCuriosities] = useState<Curiosity[]>(curiosities);
  const [isLoading, setIsLoading] = useState(true);

  // Simulate initial loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const openModal = (curiosity: Curiosity) => {
    setSelectedCuriosity(curiosity);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedCuriosity(null), 200);
  };

  const handleFilterChange = (filtered: Curiosity[]) => {
    setFilteredCuriosities(filtered);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto">
        <Header />

        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="max-w-6xl mx-auto px-6 pb-16"
        >
          <SearchFilter
            curiosities={curiosities}
            onFilterChange={handleFilterChange}
          />

          <AnimatePresence mode="wait">
            {isLoading ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {Array.from({ length: 6 }).map((_, index) => (
                  <CardLoadingSkeleton key={index} />
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="content"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="space-y-6"
              >
                {filteredCuriosities.length > 0 ? (
                  <>
                    <div className="text-center">
                      <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-muted-foreground font-inter"
                      >
                        Showing {filteredCuriosities.length} of {curiosities.length} historical curiosities
                      </motion.p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      <AnimatePresence>
                        {filteredCuriosities.map((curiosity, index) => (
                          <CuriosityCard
                            key={curiosity.id}
                            curiosity={curiosity}
                            index={index}
                            onClick={() => openModal(curiosity)}
                          />
                        ))}
                      </AnimatePresence>
                    </div>
                  </>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-16 space-y-4"
                  >
                    <div className="w-16 h-16 mx-auto bg-accent/10 rounded-full flex items-center justify-center">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                      >
                        📚
                      </motion.div>
                    </div>
                    <h3 className="font-playfair text-xl text-foreground">
                      No curiosities found
                    </h3>
                    <p className="text-muted-foreground font-inter max-w-md mx-auto">
                      Try adjusting your search terms or clearing the filters to discover more fascinating historical stories.
                    </p>
                  </motion.div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.main>

        <Footer />
      </div>

      <CuriosityModal
        curiosity={selectedCuriosity}
        isOpen={isModalOpen}
        onClose={closeModal}
      />
    </div>
  );
};

export default Index;
