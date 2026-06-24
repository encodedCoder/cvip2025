import { motion } from "framer-motion";

const ConferenceInfo = () => {
  return (
    <motion.div
      className="p-4 lg:p-8 rounded-xl shadow-lg w-full"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <h2 className="text-4xl font-bold text-gray-900 mb-6">CVIP 2025</h2>
      <p className="text-lg text-gray-700 mb-6 leading-relaxed text-justify">
        The{" "}
        <span className="font-bold">
          10th International Conference on Computer Vision and Image Processing
          (CVIP-2025)
        </span>
        , a premier annual conference focused on Computer Vision, Image
        Processing and related AI applications will be held during
        <span className="font-bold"> December 10-13, 2025</span> at{" "}
        <span className="font-bold">
          Indian Institute of Technology Ropar (IIT Ropar), Punjab, India
        </span>
        . The conference proceedings will be published in
        <span className="italic"> Springer - CCIS series</span> (indexed in
        Scopus, SCImago, DBLP, Google Scholar)
      </p>
      <p className="text-lg text-gray-700 mb-6 leading-relaxed text-justify">
        CVIP 2025 is proudly endorsed by the{" "}
        <span className="font-bold">
          International Association for Pattern Recognition (IAPR)
        </span>{" "}
        and will be held during the celebration years of{" "}
        <span className="italic">IAPR&apos;s 50th Anniversary</span>. We are
        also delighted to announce that CVIP 2025 will be organized in
        collaboration with{" "}
        <span className="font-bold">TIH-iHub Drishti, IIT Jodhpur</span>,
        further strengthening our commitment to innovation and research
        excellence.
      </p>
      <p className="text-lg text-gray-700 mb-6 leading-relaxed text-justify">
        The CVIP conference brings together students, researchers, innovators,
        technologists and industry persons working at the forefront of AI, CV,
        and imaging, and includes a strong advisory and organizing committee
        featuring renowned international researchers. Over the years, it has
        gained strong recognition, with a current{" "}
        <span className="italic">
          <a
            href="https://scholar.google.co.in/citations?hl=en&view_op=search_venues&vq=vision+image+processing&btnG="
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline"
          >
            h5-index of 15
          </a>
        </span>
        . Previous editions of CVIP were held at{" "}
        <span className="font-bold">
          IIITDM Kancheepuram (2024), IIT Jammu (2023), VNIT Nagpur (2022), IIT
          Ropar (2021, online), IIIT Allahabad (2020, online), MNIT Jaipur
          (2019), IIITDM Jabalpur (2018), and IIT Roorkee (2017 and 2016)
        </span>
        . All these editions of CVIP have been endorsed by the IAPR. Also the
        conference proceedings are published in{" "}
        <span className="italic">
          Springer Series on Communications in Computer and Information Science
          (CCIS)
        </span>
        .
      </p>
    </motion.div>
  );
};

export default ConferenceInfo;
