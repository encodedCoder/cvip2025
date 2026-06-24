// import React from "react";
import HeroSection from "../../components/HeroSection";
import NearbyTouristPlaces from "../../components/venue/NearbyTouristPlaces";
import { AnimatePresence, motion } from "framer-motion";
import TouristLocationsTable from "../../components/venue/TouristLocationsTable";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.3 },
  },
  exit: { opacity: 0 },
};

const TouristPlacesNearby = () => {
  return (
    <div className="bg-gray-100 min-h-screen p-4 md:p-8">
      <HeroSection
        title="Nearby Tourist Places"
        imageUrl="/iitropar-pics/iitropar-pic-7.jpg"
      />

      <AnimatePresence>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="bg-white p-4 md:p-8 rounded-xl shadow-lg mt-8 max-w-6xl mx-auto"
        >
          {/* <motion.p
            className="text-center mb-6 text-sm text-gray-600"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
          >
            For more details, visit{' '}
            <a
              href="https://docs.google.com/spreadsheets/d/1jm7ipaRLh10Fz059RM-HGOcOsKBkbreylj_0uwgIp4w/edit?gid=512237231#gid=512237231"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 underline"
            >
              this spreadsheet
            </a>
            .
          </motion.p> */}

          <TouristLocationsTable />
        </motion.div>
        <motion.div>
          <NearbyTouristPlaces />
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default TouristPlacesNearby;
