import { useState, useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  MapPin,
  Navigation,
  Star,
  Clock,
  Camera,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

// Helper function to convert URLs in text to clickable links
const linkifyText = (text) => {
  if (!text) return null;

  // Regular expression to match URLs
  const urlRegex = /(https?:\/\/[^\s]+)/g;
  const parts = text.split(urlRegex);

  return parts.map((part, index) => {
    if (part.match(urlRegex)) {
      return (
        <a
          key={index}
          href={part}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 hover:underline"
        >
          {part}
        </a>
      );
    }
    return part;
  });
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.3 },
  },
  exit: { opacity: 0 },
};

// Move locations outside the component - it's static data
const TOURIST_LOCATIONS = [
  {
    name: "Golden Temple",
    city: "Amritsar",
    distance: 185,
    distanceDisplay: "185 KMs",
    travelTime: "3 hrs",
    directionsUrl:
      "https://www.google.com/maps/dir/Indian+Institute+Of+Technology%E2%80%93Ropar+(IIT%E2%80%93Ropar),+Bara+Phool,+Punjab+140001/Golden+temple+Amritsar+Guru+Dwara+Sahib,+Near+Bhandari+Bridge,+Guru+Arjun+Nagar,+Amritsar,+Punjab/@31.2998969,75.3576907,10z/data=!3m1!4b1!4m14!4m13!1m5!1m1!1s0x3905542fe45e58f7:0x5d16c2617cfdbdb8!2m2!1d76.473305!2d30.9686169!1m5!1m1!1s0x391965006a9d4bd3:0x81f41d78af33408f!2m2!1d74.8722642!2d31.6339793!3e0?entry=ttu&g_ep=EgoyMDI1MTExMC4wIKXMDSoASAFQAw%3D%3D",
    rating: 4.9,
    reviews: 200000,
    ticketCost: "NIL",
    remarks: "https://www.goldentempleamritsar.org/",
    images: [
      "/venue/golden-temple/img1.jpg",
      "/venue/golden-temple/img2.jpg",
      "/venue/golden-temple/img4.jpg",
      "/venue/golden-temple/pexels-navnidh-5458388.jpg",
      "/venue/golden-temple/pexels-navnidh-5459138.jpg",
      "/venue/golden-temple/pexels-navnidh-5499899.jpg",
      "/venue/golden-temple/pexels-navnidh-5499900.jpg",
      "/venue/golden-temple/pexels-shyam-mishra-203327-16100415.jpg",
      "/venue/golden-temple/pexels-uwc12-574313.jpg",
      "/venue/golden-temple/colorful-vibrant-indian-landscape.jpg",
      "/venue/golden-temple/view-from-rooftop.jpg",
    ],
  },
  {
    name: "Sadda Pind",
    city: "Amritsar",
    distance: 197,
    distanceDisplay: "197 KMs",
    travelTime: "3 hrs",
    directionsUrl:
      "https://www.google.com/maps/dir/Indian+Institute+Of+Technology%E2%80%93Ropar+(IIT%E2%80%93Ropar),+Bara+Phool,+Punjab+140001/Sadda+Pind+Amritsar,+behind+Main+Bypass+Road,+Guru+Nanak+Dev+University,+Amritsar,+Punjab/@31.318367,75.3299566,10z/data=!3m1!4b1!4m14!4m13!1m5!1m1!1s0x3905542fe45e58f7:0x5d16c2617cfdbdb8!2m2!1d76.473305!2d30.9686169!1m5!1m1!1s0x3919651615ddaea5:0xad988e4fb5130794!2m2!1d74.8131716!2d31.6440198!3e0?entry=ttu&g_ep=EgoyMDI1MTExMC4wIKXMDSoASAFQAw%3D%3D",
    rating: 4.3,
    reviews: 16000,
    ticketCost: "₹800/person",
    remarks: "https://www.saddapind.co.in/",
    images: [
      "/venue/sadda-pind/img1.jpg",
      "/venue/sadda-pind/img2.jpg",
      "/venue/sadda-pind/img3.jpg",
      "/venue/sadda-pind/img4.jpg",
      "/venue/sadda-pind/img5.jpg",
      "/venue/sadda-pind/img6.jpg",
      "/venue/sadda-pind/img7.jpg",
    ],
  },

  {
    name: "Virasat-e-Khalsa",
    city: "Anandpur Sahib, Punjab",
    distance: 48,
    distanceDisplay: "48 KMs",
    travelTime: "1 hr",
    directionsUrl:
      "https://www.google.com/maps/dir/IIT+Ropar,+Bara+Phool,+Punjab/6GJ3%2BJRC+Gurdwara+Qila+Sri+Anandgarh+Sahib,+Nai+Abadi,+Anandpur+Sahib,+Punjab+140118/@31.100721,76.378755,11z/data=!3m1!4b1!4m14!4m13!1m5!1m1!1s0x3905542fe45e58f7:0x5d16c2617cfdbdb8!2m2!1d76.473305!2d30.9686169!1m5!1m1!1s0x39054baad567c00d:0xf1f905b15743356!2m2!1d76.5045022!2d31.2315573!3e0?entry=ttu&g_ep=EgoyMDI1MTEwOS4wIKXMDSoASAFQAw%3D%3D",
    rating: 4.7,
    reviews: 17000,
    ticketCost: "-",
    remarks: "https://rupnagar.nic.in/tourist-place/virasat-e-khalsa/",
    images: [
      "/venue/virasat-e-khalsa/img2.jpg",
      "/venue/virasat-e-khalsa/img4.jpg",
      "/venue/virasat-e-khalsa/img6.jpg",
      "/venue/virasat-e-khalsa/img7.jpg",
      "/venue/virasat-e-khalsa/img9.jpg",
      "/venue/virasat-e-khalsa/img10.jpg",
      "/venue/virasat-e-khalsa/img11.jpg",
      "/venue/virasat-e-khalsa/img12.jpg",
      "/venue/virasat-e-khalsa/8.jpg",
      "/venue/virasat-e-khalsa/73538924.jpg",
      "/venue/virasat-e-khalsa/5c3eb9e619c45-Virasat_e_Khalsa_Attractions.jpg",
      "/venue/virasat-e-khalsa/14107772_1079242105492125_6779142789064983037_o-1024x901.jpg",
      "/venue/virasat-e-khalsa/khalsaheritagememorial176.jpg",
      "/venue/virasat-e-khalsa/Virasat-e-khalsa-9.webp",
      "/venue/virasat-e-khalsa/Virasat-e-Khalsa-Roxy.jpg",
    ],
  },
  {
    name: "Anandpur Sahib Gurudwara",
    city: "Anandpur Sahib, Punjab",
    distance: 48,
    distanceDisplay: "48 KMs",
    travelTime: "1 hr",
    directionsUrl:
      "https://www.google.com/maps/dir/IIT+Ropar,+Bara+Phool,+Punjab/6GJ3%2BJRC+Gurdwara+Qila+Sri+Anandgarh+Sahib,+Nai+Abadi,+Anandpur+Sahib,+Punjab+140118/@31.100721,76.378755,11z/data=!3m1!4b1!4m14!4m13!1m5!1m1!1s0x3905542fe45e58f7:0x5d16c2617cfdbdb8!2m2!1d76.473305!2d30.9686169!1m5!1m1!1s0x39054baad567c00d:0xf1f905b15743356!2m2!1d76.5045022!2d31.2315573!3e0?entry=ttu&g_ep=EgoyMDI1MTEwOS4wIKXMDSoASAFQAw%3D%3D",
    rating: 4.9,
    reviews: 11000,
    ticketCost: "NIL",
    remarks: "https://en.wikipedia.org/wiki/Anandpur_Sahib",
    images: [
      "/venue/anandpur-sahib-gurudwara/img1.png",
      "/venue/anandpur-sahib-gurudwara/img2.jpg",
      "/venue/anandpur-sahib-gurudwara/img4.jpg",
      "/venue/anandpur-sahib-gurudwara/Anandpur Sahib.jpg",
      "/venue/anandpur-sahib-gurudwara/21362119715_9fc4843c4a_b.jpg",
      "/venue/anandpur-sahib-gurudwara/5871738789_a8f6ec2932_b.jpg",
      "/venue/anandpur-sahib-gurudwara/Takhat-Sri-Kesgarh-Sahib-Anandpur-Sahib.jpg",
      "/venue/anandpur-sahib-gurudwara/Takht_Sri_Kesgarh_Sahib_-_Anandpur_Sahib.jpg",
    ],
  },
  {
    name: "Rock Garden",
    city: "Chandigarh",
    distance: 55,
    distanceDisplay: "55 KMs",
    travelTime: "1.5 hrs",
    directionsUrl:
      "https://www.google.com/maps/dir/Indian+Institute+Of+Technology%E2%80%93Ropar+(IIT%E2%80%93Ropar),+Bara+Phool,+Punjab+140001/Golden+temple+Amritsar+Guru+Dwara+Sahib,+Near+Bhandari+Bridge,+Guru+Arjun+Nagar,+Amritsar,+Punjab/@31.2998969,75.3576907,10z/data=!3m1!4b1!4m14!4m13!1m5!1m1!1s0x3905542fe45e58f7:0x5d16c2617cfdbdb8!2m2!1d76.473305!2d30.9686169!1m5!1m1!1s0x391965006a9d4bd3:0x81f41d78af33408f!2m2!1d74.8722642!2d31.6339793!3e0?entry=ttu&g_ep=EgoyMDI1MTExMC4wIKXMDSoASAFQAw%3D%3D",
    rating: 4.5,
    reviews: 53000,
    ticketCost: "₹10-30/person",
    remarks: "https://chandigarhtourism.in/the-rock-garden-of-chandigarh",
    images: [
      "/venue/rock-garden/img1.jpg",
      "/venue/rock-garden/img2.jpg",
      "/venue/rock-garden/img3.jpg",
      "/venue/rock-garden/img4.jpg",
      "/venue/rock-garden/img5.jpg",
      "/venue/rock-garden/img6.jpg",
      "/venue/rock-garden/img7.jpg",
      "/venue/rock-garden/img8.jpg",
      "/venue/rock-garden/img9.jpg",
      "/venue/rock-garden/img10.jpg",
      "/venue/rock-garden/img11.jpg",
      "/venue/rock-garden/img12.jpg",
      "/venue/rock-garden/img13.jpg",
      "/venue/rock-garden/img14.jpg",
      "/venue/rock-garden/img15.jpg",
      "/venue/rock-garden/img16.jpg",
      "/venue/rock-garden/Chandigarh.jpg",
      "/venue/rock-garden/97959-Rock-Garden.jpg",
      "/venue/rock-garden/6eecfe998ce6b2032de48cc78eca2d03.jpg",
      "/venue/rock-garden/1722076113966_RockGarden2.webp",
      "/venue/rock-garden/1722076118783_RockGarden3.webp",
      "/venue/rock-garden/istockphoto-843630596-612x612.jpg",
      "/venue/rock-garden/rock-garden-chandigarh-attr-hero-2.jpg",
      "/venue/rock-garden/rock-garden-chandigarh-d2e85dc747-5ht569-webp-1ea56df133-1752062307310.webp",
      "/venue/rock-garden/Rock-Garden-Chandigarh-–-Where-Urban-Waste-Becomes-Artistic-Wonder-02.webp",
      "/venue/rock-garden/rock-gardens-01.webp",
    ],
  },
  {
    name: "Sukhna Lake",
    city: "Chandigarh",
    distance: 55,
    distanceDisplay: "55 KMs",
    travelTime: "1.5 hrs",
    directionsUrl:
      "https://www.google.com/maps/dir/Indian+Institute+Of+Technology%E2%80%93Ropar+(IIT%E2%80%93Ropar),+Bara+Phool,+Punjab+140001/Sukhna+Lake+Chandigarh,+Sector+1,+Chandigarh/@30.8514759,76.476634,11z/data=!3m1!4b1!4m14!4m13!1m5!1m1!1s0x3905542fe45e58f7:0x5d16c2617cfdbdb8!2m2!1d76.473305!2d30.9686169!1m5!1m1!1s0x390fed3a54e33383:0x8773043b4873c016!2m2!1d76.8105866!2d30.7447621!3e0?entry=ttu&g_ep=EgoyMDI1MTExMC4wIKXMDSoASAFQAw%3D%3D",
    rating: 4.6,
    reviews: 10500,
    ticketCost: "NIL",
    remarks:
      "₹250-500/person boat rides available. https://chandigarhtourism.in/sukhna-lake-chandigarh",
    images: [
      "/venue/sukhna-lake/img1.jpg",
      "/venue/sukhna-lake/img2.jpg",
      "/venue/sukhna-lake/img3.jpg",
      "/venue/sukhna-lake/img4.JPG",
      "/venue/sukhna-lake/img5.jpg",
      "/venue/sukhna-lake/1722077329306_SukhnaLake6.webp",
      "/venue/sukhna-lake/23913875383_6fd6bd16ef_b.jpg",
      "/venue/sukhna-lake/kdjr5dsp3o141.jpg",
      "/venue/sukhna-lake/sukhna-lake-chandigarh-chandigarh-2-attr-hero.jpg",
      "/venue/sukhna-lake/Sukhna-Lake-Chandigarh.jpg",
      "/venue/sukhna-lake/Sukhna_Lake_Chandigarh_during_WCI2016.jpg",
      "/venue/sukhna-lake/The-man-made--rain-fed-lake-is-home-to-30-odd-spec_1678655698383.jpg",
    ],
  },
  {
    name: "Haveli Jalandhar",
    city: "Jalandhar",
    distance: 96.8,
    distanceDisplay: "96.8 KMs",
    travelTime: "1.5 hrs",
    directionsUrl:
      "http://google.com/maps/dir/IIT+Ropar,+Bara+Phool,+Punjab/Haveli,+Jalandhar+-+Phagwara+Highway,+Grand+Trunk+Rd,+Jalandhar,+Punjab+144411/@31.2089893,75.7852588,12.13z/data=!4m14!4m13!1m5!1m1!1s0x3905542fe45e58f7:0x5d16c2617cfdbdb8!2m2!1d76.473305!2d30.9686169!1m5!1m1!1s0x391a58d254051053:0x79a3b83ecfe44040!2m2!1d75.6764807!2d31.2778478!3e0?entry=ttu&g_ep=EgoyMDI1MTEwOS4wIKXMDSoASAFQAw%3D%3D",
    rating: 4.4,
    reviews: 68000,
    ticketCost: "Based on Food ordered",
    remarks:
      "Good food and amazing display of Punjabi culture https://haveli.co/jalandhar/",
    images: [
      "/venue/haveli-jalandhar/img1.jpg",
      "/venue/haveli-jalandhar/img2.jpg",
      "/venue/haveli-jalandhar/img3.jpg",
      "/venue/haveli-jalandhar/img4.jpg",
      "/venue/haveli-jalandhar/img5.jpg",
      "/venue/haveli-jalandhar/21.jpg",
      "/venue/haveli-jalandhar/24.jpg",
      "/venue/haveli-jalandhar/maxresdefault.jpg",
    ],
  },
  {
    name: "Jang-e-Azadi Memorial",
    city: "Jalandhar (Kartarpur)",
    distance: 122,
    distanceDisplay: "122 KMs",
    travelTime: "1.75 hrs",
    directionsUrl:
      "https://www.google.com/maps/dir/IIT+Ropar,+Bara+Phool,+Punjab/Jang-e-Azadi+Memorial,+Grand+Trunk+Rd,+Kartarpur,+Punjab+144801/@31.1479106,75.6507491,10z/data=!4m14!4m13!1m5!1m1!1s0x3905542fe45e58f7:0x5d16c2617cfdbdb8!2m2!1d76.473305!2d30.9686169!1m5!1m1!1s0x391a4de006c588ad:0x6669e77d3d0d7375!2m2!1d75.5055126!2d31.4339683!3e0?entry=ttu&g_ep=EgoyMDI1MTEwOS4wIKXMDSoASAFQAw%3D%3D",
    rating: 4.3,
    reviews: 4400,
    ticketCost: "₹100/person",
    remarks: "https://jalandhar.nic.in/gallery/jang-e-azadi/",
    images: [
      "/venue/jang-e-azadi-memorial/img1.jpg",
      "/venue/jang-e-azadi-memorial/img2.jpg",
      "/venue/jang-e-azadi-memorial/img3.jpg",
      "/venue/jang-e-azadi-memorial/img4.jpg",
      "/venue/jang-e-azadi-memorial/img5.jpg",
      "/venue/jang-e-azadi-memorial/img6.jpg",
      "/venue/jang-e-azadi-memorial/img7.jpg",
    ],
  },
  {
    name: "Choki Dhani (Rajasthan Culture Based)",
    city: "Panchkula",
    distance: 68.5,
    distanceDisplay: "68.5 KMs",
    travelTime: "1.5 hrs",
    directionsUrl:
      "https://www.google.com/maps/dir/IIT+Ropar,+Bara+Phool,+Punjab/Chokhi+Dhani+Resort,+Amravati+Enclave,+Pinjore+Urban+Complex,+Shimla,+NH22,+NH+5,+Kalka,+Haryana+134105/@30.8411163,76.5250307,11z/data=!3m1!4b1!4m14!4m13!1m5!1m1!1s0x3905542fe45e58f7:0x5d16c2617cfdbdb8!2m2!1d76.473305!2d30.9686169!1m5!1m1!1s0x390f92182db721a5:0x86a9dddf9742e01b!2m2!1d76.9073801!2d30.7583924!3e0?entry=ttu&g_ep=EgoyMDI1MTExMC4wIKXMDSoASAFQAw%3D%3D",
    rating: 4.1,
    reviews: 6900,
    ticketCost: "₹500-1000/person",
    remarks: "https://chokhidhanipanchkula.com/",
    images: [
      "/venue/choki-dhani/img1.jpg",
      "/venue/choki-dhani/img2.jpg",
      "/venue/choki-dhani/img3.jpg",
      "/venue/choki-dhani/img4.jpg",
    ],
  },
  {
    name: "Pinjore Garden",
    city: "Panchkula",
    distance: 71,
    distanceDisplay: "66.5 KMs",
    travelTime: "1.5 hrs",
    directionsUrl:
      "https://www.google.com/maps/dir/Indian+Institute+Of+Technology%E2%80%93Ropar+(IIT%E2%80%93Ropar),+Bara+Phool,+Punjab+140001/Pinjore+Garden,+Pinjore,+Haryana/@30.8411163,76.5250307,11z/data=!4m14!4m13!1m5!1m1!1s0x3905542fe45e58f7:0x5d16c2617cfdbdb8!2m2!1d76.473305!2d30.9686169!1m5!1m1!1s0x390f8d00778d66bb:0xf4f1efe622018976!2m2!1d76.9146875!2d30.7940625!3e0?entry=ttu&g_ep=EgoyMDI1MTExMC4wIKXMDSoASAFQAw%3D%3D",
    rating: 4.3,
    reviews: 25000,
    ticketCost: "₹10-125/person",
    remarks:
      "https://www.haryana.gov.in/places-centres/yadavindra-garden-pinjorepanchkula/",
    images: [
      "/venue/pinjore-garden/img1.jpg",
      "/venue/pinjore-garden/img4.jpg",
      "/venue/pinjore-garden/img5.jpg",
      "/venue/pinjore-garden/img6.jpg",
      "/venue/pinjore-garden/img7.jpg",
      "/venue/pinjore-garden/1633987025images (87).jpg",
    ],
  },
  {
    name: "Mata Mansa Devi Temple",
    city: "Panchkula",
    distance: 60,
    distanceDisplay: "60 KMs",
    travelTime: "1.5 hrs",
    directionsUrl:
      "https://www.google.com/maps/dir/IIT+Ropar,+Bara+Phool,+Punjab/Mata+Mansa+Devi+Temple,+Panchkula,+Mansa+Devi+Complex,+MDC+Sector+4,+Panchkula,+Haryana/@30.8479196,76.5018598,11z/data=!3m1!4b1!4m14!4m13!1m5!1m1!1s0x3905542fe45e58f7:0x5d16c2617cfdbdb8!2m2!1d76.473305!2d30.9686169!1m5!1m1!1s0x390f931b6aaaaaab:0x7d68fa0560ac0d32!2m2!1d76.8606893!2d30.7236487!3e0?entry=ttu&g_ep=EgoyMDI1MTExMC4wIKXMDSoASAFQAw%3D%3D",
    rating: 4.8,
    reviews: 15000,
    ticketCost: "NIL",
    remarks: "https://mansadevi.org.in/",
    images: [
      "/venue/mata-mansa-devi-temple/img2.jpg",
      "/venue/mata-mansa-devi-temple/10.jpg",
      "/venue/mata-mansa-devi-temple/18.jpg",
      "/venue/mata-mansa-devi-temple/2-or-1-hour.jpg",
      "/venue/mata-mansa-devi-temple/2514cc0b15be6df27f98799a7497972f.jpg",
      "/venue/mata-mansa-devi-temple/img-20181207-081330-largejpg.jpg",
      "/venue/mata-mansa-devi-temple/Mansa-Devi-Mandir-Panchkula-5.jpg",
      "/venue/mata-mansa-devi-temple/mansa-devi-temple.jpg",
      "/venue/mata-mansa-devi-temple/mansa_pic2.jpg",
      "/venue/mata-mansa-devi-temple/temple.jpg",
    ],
  },
  {
    name: "Ropar Archeological Museum",
    city: "Ropar",
    distance: 6.7,
    distanceDisplay: "6.7 KMs",
    travelTime: "10 Mins",
    directionsUrl:
      "https://www.google.com/maps/dir/IIT+Ropar,+Bara+Phool,+Punjab/Ropar+Archeological+Museum,+Archeological+museum,+Giani+Zail+Singh+Nagar,+Rupnagar,+Punjab+140001/@30.9686613,76.4876333,15z/data=!3m1!4b1!4m14!4m13!1m5!1m1!1s0x3905542fe45e58f7:0x5d16c2617cfdbdb8!2m2!1d76.473305!2d30.9686169!1m5!1m1!1s0x39055448e59f1bcf:0xb1fd55baf007e43!2m2!1d76.5217972!2d30.9725618!3e0?entry=ttu&g_ep=EgoyMDI1MTExMC4wIKXMDSoASAFQAw%3D%3D",
    rating: 4.3,
    reviews: 566,
    ticketCost: "₹5/person",
    remarks:
      "Timings of visit: 10.00 am to 5.00 pm. Sunday closed. https://rupnagar.nic.in/tourist-place/archeological-museum/",
    images: [
      "/venue/ropar-archeological-museum/img1.png",
      "/venue/ropar-archeological-museum/img2.jpg",
      "/venue/ropar-archeological-museum/img3.jpg",
      "/venue/ropar-archeological-museum/img4.jpg",
      "/venue/ropar-archeological-museum/img5.jpg",
    ],
  },
];

const TouristLocationsTable = () => {
  const [sortBy, setSortBy] = useState("");
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const sortedLocations = useMemo(() => {
    if (!sortBy) return TOURIST_LOCATIONS;

    return [...TOURIST_LOCATIONS].sort((a, b) => {
      switch (sortBy) {
        case "rating":
          return b.rating - a.rating;
        case "distance":
          return a.distance - b.distance;
        case "travelTime":
          return a.travelTime.localeCompare(b.travelTime);
        case "city":
          return a.city.localeCompare(b.city);
        default:
          return 0;
      }
    });
  }, [sortBy]); // Now only depends on sortBy

  const openImageModal = (location, index = 0) => {
    setSelectedLocation(location);
    setCurrentImageIndex(index);
  };

  const closeModal = () => {
    setSelectedLocation(null);
    setCurrentImageIndex(0);
  };

  const nextImage = () => {
    if (selectedLocation) {
      setCurrentImageIndex((prev) =>
        prev === selectedLocation.images.length - 1 ? 0 : prev + 1
      );
    }
  };

  const prevImage = () => {
    if (selectedLocation) {
      setCurrentImageIndex((prev) =>
        prev === 0 ? selectedLocation.images.length - 1 : prev - 1
      );
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto p-4 md:p-6">
      {/* Header with Sort */}
      <div className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
          Some Tourist Locations
        </h1>

        <div className="flex items-center gap-2">
          <label className="text-sm font-medium text-gray-700">Sort by:</label>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
          >
            <option value="">Default</option>
            <option value="rating">Google Rating</option>
            <option value="distance">Distance</option>
            <option value="travelTime">Travel Time from IIT Ropar</option>
            <option value="city">City</option>
          </select>
        </div>
      </div>

      {/* Desktop Table View */}
      <div className="hidden md:block bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Name
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  City
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Approx. Distance
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Travel Time from IIT Ropar
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Google Rating (# of Reviews)
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Ticket Cost
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {sortedLocations.map((location, idx) => (
                <tr key={idx} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-4">
                    <div className="font-medium text-gray-900">
                      {location.name}
                    </div>
                    <div className="text-sm text-gray-500 mt-1">
                      {linkifyText(location.remarks)}
                    </div>
                  </td>
                  <td className="px-4 py-4 text-gray-700">{location.city}</td>
                  <td className="px-4 py-4 text-gray-700">
                    {location.distanceDisplay}
                  </td>
                  <td className="px-4 py-4 text-gray-700">
                    {location.travelTime}
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-medium text-gray-900">
                        {location.rating}
                      </span>
                      <span className="text-sm text-gray-500">
                        ({location.reviews.toLocaleString()})
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        location.ticketCost === "NIL" ||
                        location.ticketCost === "-"
                          ? "bg-green-100 text-green-800"
                          : "bg-blue-100 text-blue-800"
                      }`}
                    >
                      {location.ticketCost}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex gap-2">
                      <button
                        onClick={() =>
                          window.open(location.directionsUrl, "_blank")
                        }
                        className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors cursor-pointer"
                        title="Get Directions"
                      >
                        <Navigation className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => openImageModal(location)}
                        className="p-2 text-purple-600 hover:bg-purple-100 rounded-lg transition-colors cursor-pointer"
                        title="View Images"
                      >
                        <Camera className="w-5 h-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile Card View */}
      <div className="md:hidden space-y-4">
        {sortedLocations.map((location, idx) => (
          <div
            key={idx}
            className="bg-white rounded-lg shadow-sm border border-gray-200 p-4"
          >
            <div className="flex justify-between items-start mb-3">
              <h3 className="font-semibold text-lg text-gray-900">
                {location.name}
              </h3>
              <span
                className={`px-2 py-1 rounded-full text-xs font-medium ${
                  location.ticketCost === "NIL" || location.ticketCost === "-"
                    ? "bg-green-100 text-green-800"
                    : "bg-blue-100 text-blue-800"
                }`}
              >
                {location.ticketCost}
              </span>
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <MapPin className="w-4 h-4" />
                <span>{location.city}</span>
              </div>

              <div className="flex items-center gap-4 text-sm text-gray-600">
                <span>{location.distanceDisplay}</span>
                <span>•</span>
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  <span>{location.travelTime}</span>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span className="font-medium text-gray-900">
                  {location.rating}
                </span>
                <span className="text-sm text-gray-500">
                  ({location.reviews.toLocaleString()} reviews)
                </span>
              </div>
            </div>

            <p className="text-sm text-gray-600 mb-4">
              {linkifyText(location.remarks)}
            </p>

            <div className="flex gap-2">
              <button
                onClick={() => window.open(location.directionsUrl, "_blank")}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors cursor-pointer"
              >
                <Navigation className="w-4 h-4" />
                <span>Directions</span>
              </button>
              <button
                onClick={() => openImageModal(location)}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors cursor-pointer"
              >
                <Camera className="w-4 h-4" />
                <span>Images</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Image Modal */}
      {selectedLocation && (
        <AnimatePresence>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="bg-white p-4 md:p-8 rounded-xl shadow-lg mt-8 max-w-6xl mx-auto"
          >
            <div
              className="fixed inset-0 flex items-center justify-center z-50 p-4"
              style={{ backgroundColor: "rgba(0, 0, 0, 0.5)" }}
              onClick={closeModal}
            >
              <div
                className="relative bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={closeModal}
                  className="absolute top-4 right-4 z-10 p-2 bg-white rounded-full shadow-lg hover:bg-gray-300 transition-colors cursor-pointer"
                >
                  <X className="w-6 h-6" />
                </button>

                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    {selectedLocation.name}
                  </h3>

                  {selectedLocation.images.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-[400px] bg-gray-100 rounded-lg">
                      <Camera className="w-16 h-16 text-gray-400 mb-4" />
                      <p className="text-xl text-gray-600 font-medium">
                        Will be updated soon
                      </p>
                    </div>
                  ) : (
                    <div className="relative">
                      <img
                        src={`/cvip2025/${selectedLocation.images[currentImageIndex]}`}
                        alt={`${selectedLocation.name} - Image ${
                          currentImageIndex + 1
                        }`}
                        className="w-full h-[400px] object-cover rounded-lg"
                      />

                      {selectedLocation.images.length > 1 && (
                        <>
                          <button
                            onClick={prevImage}
                            className="absolute left-2 top-1/2 -translate-y-1/2 p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 transition-colors"
                          >
                            <ChevronLeft className="w-6 h-6 cursor-pointer" />
                          </button>
                          <button
                            onClick={nextImage}
                            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 transition-colors"
                          >
                            <ChevronRight className="w-6 h-6 cursor-pointer" />
                          </button>

                          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-3 py-1 bg-black bg-opacity-60 text-white rounded-full text-sm">
                            {currentImageIndex + 1} /{" "}
                            {selectedLocation.images.length}
                          </div>
                        </>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      )}
    </div>
  );
};

export default TouristLocationsTable;
