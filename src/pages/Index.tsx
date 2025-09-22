import { useState } from "react";
import { motion } from "framer-motion";
import { Header } from "@/components/Header";
import { CuriosityCard } from "@/components/CuriosityCard";
import { CuriosityModal } from "@/components/CuriosityModal";
import { Footer } from "@/components/Footer";
import { curiosities, Curiosity } from "@/data/curiosities";

const Index = () => {
  const [selectedCuriosity, setSelectedCuriosity] = useState<Curiosity | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = (curiosity: Curiosity) => {
    setSelectedCuriosity(curiosity);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedCuriosity(null), 200);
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {curiosities.map((curiosity, index) => (
              <CuriosityCard
                key={curiosity.id}
                curiosity={curiosity}
                index={index}
                onClick={() => openModal(curiosity)}
              />
            ))}
          </div>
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
