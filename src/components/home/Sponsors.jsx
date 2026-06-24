// import React from "react";
import { motion } from "framer-motion";

const TechnicalSponsors = () => {
  const sponsors = [
    {
      name: "IIT Ropar",
      image: "/cvip2025/sponsors/iit-ropar.jpg",
      url: "https://www.iitrpr.ac.in/",
    },
    {
      name: "IAPR",
      image: "/cvip2025/sponsors/iapr-50.png",
      url: "https://iapr.org/",
    },
    {
      name: "Springer",
      image: "/cvip2025/sponsors/springer.webp",
      url: "https://www.springer.com/",
    },
    {
      name: "CCIS",
      image: "/cvip2025/sponsors/ccis.png",
      url: "https://www.springer.com/series/7899",
    },
    {
      name: "TIH IIT Jodhpur",
      image: "/cvip2025/sponsors/tih-logo.png",
      url: "https://ihub-drishti.ai/",
    },
    {
      name: "Armatura",
      image: "/cvip2025/sponsors/armatura_logo_3_color.png",
      url: "https://armatura.us/",
    },
    {
      name: "Netweb Technologies",
      image: "/cvip2025/sponsors/netweb-tech.png",
      url: "https://netwebindia.com/",
    },
    {
      name: "IDEMIA Public Security",
      image: "/cvip2025/sponsors/idemia.png",
      url: "https://www.idemia.com/business/idemia-public-security",
    },
    {
      name: "ANRF",
      image: "/cvip2025/sponsors/anrf-logo.png",
      url: "https://www.anrfonline.in/ANRF/HomePage",
    },
    {
      name: "MEITY",
      image: "/cvip2025/sponsors/meity.png",
      url: "https://meity.gov.in/",
    },
    {
      name: "MathWorks MATLAB",
      image: "/cvip2025/sponsors/mathworks-logo.png",
      url: "https://www.mathworks.com/",
    },
    {
      name: "Fore Solutions",
      image: "/cvip2025/sponsors/fore.png",
      url: "https://foresolutions.in/",
    },
  ];

  return (
    <div className="container mx-auto py-8 px-4">
      {/* Responsive flexbox: 1 column on mobile, 2 on tablet, 4 on desktop */}
      <div className="flex flex-wrap justify-center gap-8 items-center">
        {sponsors.map((sponsor, index) => (
          <motion.a
            key={index}
            href={sponsor.url}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow cursor-pointer w-full sm:w-[calc(50%-1rem)] md:w-[calc(50%-1rem)] lg:w-[calc(25%-1.5rem)]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ scale: 1.05 }}
          >
            <img
              src={sponsor.image}
              alt={sponsor.name}
              className="max-h-24 w-auto mx-auto"
            />
          </motion.a>
        ))}
      </div>
    </div>
  );
};

export default TechnicalSponsors;
