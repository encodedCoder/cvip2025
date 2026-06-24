// import React from "react";
import { motion } from "framer-motion";
import TouristPlace from "./TouristPlace";
// import TouristLocationsTable from "./TouristLocationsTable";

const touristPlacesData = [
  {
    imageUrl: "/venue/venue-1.jpg",
    title: "Rupnagar (Ropar)",
    description:
      "Rupnagar, known as Ropar, is an ancient historical site with a rich cultural heritage and archaeological significance. Explore ruins, museums, and the relics of its storied past.",
    distance: "Approximately 3 km from the IIT Ropar campus.",
    moreInfo: "Don't miss the local museum and archaeological sites.",
    bgColor: "bg-blue-50",
  },
  {
    imageUrl: "/venue/venue-2.jpg",
    title: "Chandigarh",
    description:
      "Chandigarh, often referred to as 'The City Beautiful', is famous for its modern architecture, lush green spaces, and iconic attractions like the Rock Garden, Sukhna Lake, and Capitol Complex.",
    reverse: true,
    distance: "Approximately 60 km by road from IIT Ropar.",
    moreInfo:
      "Experience vibrant urban attractions and well-planned landscapes.",
    bgColor: "bg-green-50",
  },
  {
    imageUrl: "/venue/venue-3.jpg",
    title: "Pinjore Gardens",
    description:
      "Pinjore Gardens is a historic Mughal garden known for its scenic landscapes, vibrant floral displays, and serene ambiance—a perfect retreat near Chandigarh.",
    distance: "Around 90 km by road from IIT Ropar.",
    moreInfo:
      "Enjoy a leisurely day amidst lush gardens and ancient architecture.",
    bgColor: "bg-purple-50",
  },
  {
    imageUrl: "/venue/venue-4.jpg",
    title: "Virasat-e-Khalsa",
    description:
      "Virasat-e-Khalsa, the monument of Sikh culture, is a striking museum that celebrates the rich heritage and traditions of the Sikh community. It is a must-visit for those interested in the history and art of the region.",
    distance: "Approximately 40 km from the IIT Ropar campus.",
    reverse: true,
    moreInfo:
      "Immerse yourself in captivating narratives and exhibits showcasing Sikh art, history, and spirituality.",
    bgColor: "bg-orange-50",
  },
  {
    imageUrl: "/venue/venue-5.jpg",
    title: "Amritsar",
    description:
      "Amritsar is a vibrant city known for the Golden Temple, rich Punjabi cuisine, and important historical sites. It's a cultural and spiritual hub in the region.",
    distance: "Approximately 185 kms from IIT Ropar.",
    moreInfo:
      "Visit the Golden Temple, Jallianwala Bagh, Wagah Border, Sadda Pind, and sample authentic Punjabi dishes.",
    bgColor: "bg-pink-50",
  },
  {
    imageUrl: "/venue/venue-6.jpg",
    title: "Himachal Pradesh",
    description:
      "Himachal Pradesh — popular hill destinations near IIT Ropar including Kangra, Dharamshala, Shimla, Mandi, and Manali. Scenic mountains, temples, and outdoor activities.",
    distance: "Approximately 5-6 hours by road from IIT Ropar.",
    reverse: true,
    moreInfo:
      "Places to visit: Kangra, Dharamshala, Shimla, Mandi, and Manali. Ideal for nature, culture, and adventure.",
    bgColor: "bg-teal-50",
  },
];

const TouristPlaces = () => {
  return (
    <>
      {/* <TouristLocationsTable /> */}
      <motion.div
        initial="hidden"
        animate="visible"
        exit="exit"
        className="space-y-8 mt-12 max-w-6xl mx-auto"
      >
        <motion.h2
          className="text-3xl font-bold text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Explore the Area
        </motion.h2>
        {touristPlacesData.map((place, index) => (
          <TouristPlace key={index} {...place} />
        ))}
      </motion.div>
    </>
  );
};

export default TouristPlaces;
