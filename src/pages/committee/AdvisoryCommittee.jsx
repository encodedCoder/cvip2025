import { useState, useEffect } from "react";
import MemberCard from "../../components/committee/MemberCard";
import HeroSection from "../../components/HeroSection";
import { motion } from "framer-motion";

const AdvisoryCommittee = () => {
  const internationalAdvisory = [
    {
      name: "Prof. Alan Bovik",
      role: "University of Texas at Austin, USA",
      image: "/committee/international/alan_bovik.jpg",
      link: "https://www.ece.utexas.edu/people/faculty/alan-bovik",
    },
    {
      name: "Prof. Henning Müller",
      role: "HES-SO Valais & University of Geneva, Switzerland",
      image: "/committee/international/henning_muller.jpg",
      link: "https://medgift.hevs.ch/wordpress/team/henning-mueller/",
    },
    {
      name: "Prof. Jonathan Wu",
      role: "University of Windsor, Canada",
      image: "/committee/international/jonathan_wu.jpg",
      link: "https://www.uwindsor.ca/engineering/electrical/317/dr-jonathan-wu",
    },
    {
      name: "Prof. Raghavendra Ramachandra",
      role: "Norwegian University of Science and Technology, Norway",
      image: "/committee/international/raghavendra_ramachandra.jpg",
      link: "https://www.ntnu.edu/employees/raghavendra.ramachandra",
    },
    {
      name: "Prof. Ondrej Krejcar",
      role: "University of Hradec Kralove, Czech Republic, Prague",
      image: "/committee/international/ondrej_krejcar.jpg",
      link: "https://www.uhk.cz/en/person/3321/ondrej-krejcar",
    },
    {
      name: "Prof. Daniel P. Lopresti",
      role: "Lehigh University, USA",
      image: "/committee/international/daniel_lopresti.jpg",
      link: "https://engineering.lehigh.edu/faculty/daniel-p-lopresti",
    },
    {
      name: "Prof Ishwar K Sethi",
      role: "Oakland University, USA",
      image: "/committee/international/ishwar_sethi.jpg",
      link: "https://wwwp.oakland.edu/secs/directory/sethi/",
    },
    {
      name: "Prof. Vladimír Mařík",
      role: "CIIRC, Czech Technical University, Czech Republic, Prague",
      image: "/committee/international/vladimir_marik.jpg",
      link: "https://www.ciirc.cvut.cz/teams-labs/INTSYS/",
    },
    {
      name: "Prof. Sule Yildirim Yayilgan",
      role: "NTNU, Norway",
      image: "/committee/international/sule_yayilgan.jpg",
      link: "https://www.ntnu.edu/employees/sule.yildirim",
    },
    {
      name: "Prof. Barbara Zitova",
      role: "Academy of Sciences of the Czech, Czech Republic, Prague",
      image: "/committee/international/barbara_zitova.jpg",
      link: "http://www.utia.cas.cz/people/zitova",
    },
  ];

  const nationalAdvisory = [
    {
      name: "Prof. A. N. Rajagopalan",
      role: "IIT Madras, India",
      image: "/committee/national/rajagopalan.jpg",
      link: "https://www.ee.iitm.ac.in/raju/",
    },
    {
      name: "Prof. Santanu Choudhary",
      role: "IIT Delhi, India",
      image: "/committee/national/santanu_choudhary.jpg",
      link: "https://web.iitd.ac.in/~santanuc/",
    },
    {
      name: "Prof. V. M. Gadre",
      role: "IIT Bombay, India",
      image: "/committee/national/vm_gadre.jpg",
      link: "https://www.ee.iitb.ac.in/wiki/faculty/vmgadre",
    },
    {
      name: "Prof. Jayanta Mukhopadhyay",
      role: "IIT Khargpur, India",
      image: "/committee/national/jayanta_mukhopadhyay.jpg",
      link: "http://www.facweb.iitkgp.ac.in/~jay/",
    },
    {
      name: "Prof. Sushmita Mitra",
      role: "Indian Statistical Institute, Kolkata, India",
      image: "/committee/national/sushmita_mitra.jpg",
      link: "https://www.isical.ac.in/~sushmita/",
    },
    {
      name: "Prof. Yegnanarayana B",
      role: "IIIT Hyderabad, India",
      image: "/committee/national/yegnanarayana_b.jpg",
      link: "https://www.iiit.ac.in/faculty/yegnanarayana-b/",
    },
    {
      name: "Prof. Sanjay Kumar Singh",
      role: "IIT BHU, India",
      image: "/committee/national/sanjay_singh.jpg",
      link: "https://www.iitbhu.ac.in/dept/cse/people/skscse",
    },
    {
      name: "Prof. Rajeev Srivastava",
      role: "IIT BHU (on deputation as Director, IIIT Ranchi), India",
      image: "/committee/national/rajeev_srivastava.jpg",
      link: "https://www.iitbhu.ac.in/dept/cse/people/rajeevcse",
    },
    {
      name: "Prof. Chetan Arora",
      role: "IIT Delhi, India",
      image: "/committee/national/chetan_arora.jpg",
      link: "https://www.cse.iitd.ac.in/~chetan/",
    },
    {
      name: "Prof. Sumohana S. Channappayya",
      role: "IIT Hyderabad, India",
      image: "/committee/national/sumohana_channappayya.jpg",
      link: "https://www.iith.ac.in/ee/sumohana/",
    },
  ];

  const [isClient, setIsClient] = useState(false);
  const [activeSection, setActiveSection] = useState("international");

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) return null;

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-6">
      <HeroSection
        title="Advisory Committee"
        imageUrl="/iitropar-pics/iitropar-pic-7.jpg"
      />

      {/* Toggle Buttons */}
      <div className="flex justify-center mt-8 mb-10">
        <button
          onClick={() => setActiveSection("international")}
          className={`px-6 py-3 mx-2 rounded-md font-semibold transition-all ${
            activeSection === "international"
              ? "bg-red-600 text-white shadow-md"
              : "bg-gray-200 text-gray-700 hover:bg-gray-300"
          }`}
        >
          International Advisory
        </button>
        <button
          onClick={() => setActiveSection("national")}
          className={`px-6 py-3 mx-2 rounded-md font-semibold transition-all ${
            activeSection === "national"
              ? "bg-red-600 text-white shadow-md"
              : "bg-gray-200 text-gray-700 hover:bg-gray-300"
          }`}
        >
          National Advisory
        </button>
      </div>

      {/* Section Title */}
      <div className="text-center mt-4 mb-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-red-500">
          {activeSection === "international"
            ? "International Advisory Committee"
            : "National Advisory Committee"}
        </h2>
      </div>

      {/* Display current active section */}
      {activeSection === "international" && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap justify-center gap-6 container mx-auto mt-4"
        >
          {internationalAdvisory.map((member, index) => (
            <div key={index} className="text-center">
              <MemberCard
                name={member.name}
                role={member.role}
                image={member.image}
                link={member.link}
              />
            </div>
          ))}
        </motion.div>
      )}

      {activeSection === "national" && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap justify-center gap-6 container mx-auto mt-4"
        >
          {nationalAdvisory.map((member, index) => (
            <div key={index} className="text-center">
            <MemberCard
              name={member.name}
              role={member.role}
              image={member.image}
              link={member.link}
            />
          </div>
          ))}
        </motion.div>
      )}
    </div>
  );
};

export default AdvisoryCommittee;
