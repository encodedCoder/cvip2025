import { useState, useEffect } from "react";
import HeroSection from "../../components/HeroSection";
import { motion, AnimatePresence } from "framer-motion";
import MemberCard from "../../components/committee/MemberCard";

const Keynotes = () => {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
    exit: { opacity: 0 },
  };

  const sectionVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  const speakers = [
    {
      name: "Prof. Anil K. Jain",
      title: "University Distinguished Professor",
      affiliation: "Michigan State University, USA",
      image: "/keynotes/anil.jpg",
      bioHTML: `
        <p><strong>Prof. Anil K. Jain</strong> was honored with the 17th <strong><a href="https://www.frontiersofknowledgeawards-fbbva.es/galardonados/anil-k-jain-2/" class="text-blue-600 hover:underline" target="_blank">Frontiers of Knowledge Award </a></strong> for his "core contributions" to machine learning, which have unlocked "applications of far-reaching impact on society as a whole." Often hailed as the <em>father of biometric recognition, Jain has made seminal contributions to pattern recognition, computer vision and biometrics</em>. His publications are available at <a href="https://scholar.google.com/citations?user=g-_ZXGsAAAAJ&hl=en" class="text-purple-600 hover:underline" target="_blank">Anil K. Jain - Google Scholar</a></p>
        <p class="mt-3">We are deeply honored to host <strong>Prof. Anil K. Jain</strong> as the <strong>Chief Guest</strong> for <strong>CVIP-2025</strong>, to be held at <strong>IIT Ropar</strong>.</p>
      `,
      link: "https://www.cse.msu.edu/~jain/",
      role: "University Distinguished Professor, Michigan State University, USA",
    },
    {
      name: "Prof. Venu Govindaraju",
      image: "/keynotes/venu.jpg",
      link: "https://www.buffalo.edu/cubs/members.host.html/content/shared/engineering/computer-science-engineering/profiles/faculty/ladder/govindaraju-venu.html",
      role: "Vice President Research and Economic Development and SUNY Distinguished Professor, State University of New York, Buffalo, USA",
    },
    {
      name: "Prof. Robert B. Fisher",
      image: "/keynotes/bob.png",
      link: "https://homepages.inf.ed.ac.uk/rbf/",
      role: "IAPR President and Professor of Informatics, University of Edinburgh, Scotland",
    },
    {
      name: "Prof. Richa Singh",
      image: "/keynotes/richa.jpg",
      link: "http://home.iitj.ac.in/~richa/",
      role: "IEEE Fellow and Professor - CSE, IIT Jodhpur, India",
    },
    {
      name: "Prof. Mohit Bansal",
      image: "/keynotes/mohitbansal2025.png",
      link: "https://www.cs.unc.edu/~mbansal/",
      role: "AAAI Fellow and Parker Distinguished Professor, University of North Carolina (UNC) Chapel Hill, USA",
    },
    {
      name: "Prof. Timothy Baldwin",
      image: "/keynotes/tim-baldwin-3.jpg",
      link: "https://mbzuai.ac.ae/study/faculty/timothy-baldwin/",
      role: "Provost and Professor - MBZUAI, Abu Dhabi and Melbourne Laureate Professor - Univ. of Melbourne, Australia",
    },
    {
      name: "Prof. Dinesh Manocha",
      image: "/keynotes/dmanocha.jpg",
      link: "https://www.cs.umd.edu/people/dmanocha",
      role: "IEEE, ACM and AAAI Fellow and Distinguished University Professor - CS and ECE, University of Maryland, USA",
    },
    {
      name: "Prof. Sanjay Kumar Singh",
      image: "/committee/national/sanjay_singh.jpg",
      link: "https://www.iitbhu.ac.in/dept/cse/people/skscse",
      role: "Professor CSE and Institute AI Coordinator, IIT BHU, India",
    },
  ];

  if (!isClient) return null;

  return (
    <div className="bg-gray-100 min-h-screen">
      <head>
        <title>Keynote Speakers - CVIP 2025 | IIT Ropar</title>
        <meta
          name="description"
          content="Chief Guest and Keynote Speakers for CVIP 2025 - Learn from distinguished experts in computer vision, image processing, and deep learning at IIT Ropar."
        />
        <meta
          name="keywords"
          content="CVIP 2025 keynote speakers, computer vision experts, image processing researchers, AI leaders, machine learning talks, IIT Ropar conference speakers"
        />
        <meta
          property="og:title"
          content="Keynote Speakers - CVIP 2025 Conference"
        />
        <meta
          property="og:description"
          content="Learn from distinguished experts in computer vision, image processing, and deep learning at CVIP 2025 hosted at IIT Ropar."
        />
        <meta property="og:type" content="website" />
        <meta
          name="twitter:title"
          content="Keynote Speakers - CVIP 2025 at IIT Ropar"
        />
        <meta
          name="twitter:description"
          content="Join us to hear from world-renowned experts in computer vision, image processing, and deep learning at CVIP 2025."
        />
      </head>

      <HeroSection
        title="Chief Guest and Keynote Speakers"
        imageUrl="/iitropar-pics/iitropar-pic-7.jpg"
      />

      <AnimatePresence>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="container mx-auto px-4 py-8"
        >
          <motion.section
            variants={sectionVariants}
            className="mb-12 text-center"
          >
            <h2 className="text-3xl font-bold mb-6 text-gray-800">
              Distinguished Speakers
            </h2>
            <p className="text-lg text-gray-700 max-w-4xl mx-auto mb-8">
              CVIP 2025 is honored to host world-renowned experts who will share
              their insights on computer vision, image processing, and deep
              learning.
            </p>
          </motion.section>

          {/* Featured keynote with expanded bio */}
          <motion.div
            variants={containerVariants}
            className="w-full overflow-hidden border border-gray-200 rounded-lg bg-white shadow-md mb-8 md:max-w-[80%] m-auto mx-w-[90%]"
            id="anil-k-jain"
          >
            <div className="flex flex-col md:flex-row border-b border-gray-200">
              <div className="w-full md:w-1/6 p-4 bg-amber-50 flex items-center justify-center border-r border-gray-200">
                <img
                  src={`/cvip2025${speakers[0].image}`}
                  alt={speakers[0].name}
                  className="w-full max-w-[200px] object-cover border border-gray-300"
                />
              </div>
              <div className="w-full md:w-5/6 p-6 bg-amber-50">
                <h3 className="text-2xl font-bold text-gray-800">
                  {speakers[0].name}
                </h3>
                <p className="text-md font-medium text-gray-700 mb-2">
                  {speakers[0].title}
                </p>
                <p className="text-md text-gray-600 mb-3">
                  {speakers[0].affiliation}
                </p>
                <div
                  className="text-gray-700 mb-3"
                  dangerouslySetInnerHTML={{ __html: speakers[0].bioHTML }}
                />
                <a
                  href={speakers[0].link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-800 font-medium inline-flex items-center mt-2"
                >
                  <span>Visit Personal Website</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4 ml-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                    />
                  </svg>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Keynote Speakers using MemberCard */}
          <motion.div
            variants={containerVariants}
            className="flex flex-wrap justify-center gap-6 container mx-auto mt-8 text-center"
          >
            {speakers.slice(1).map((speaker, index) => (
              <MemberCard
                key={index}
                name={speaker.name}
                role={speaker.role}
                image={speaker.image}
                link={speaker.link}
                className="text-center"
              />
            ))}
          </motion.div>

          {/* <motion.section
            variants={sectionVariants}
            className="text-center mt-8"
          >
            <p className="text-lg text-gray-700 italic">
              This esteemed list is expanding, with{" "}
              <b>
                2-3 more globally renowned researchers expected to join us at
                CVIP 2025.
              </b>
            </p>
          </motion.section> */}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default Keynotes;
