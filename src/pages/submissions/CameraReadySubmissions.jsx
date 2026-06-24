// import React from "react";
import HeroSection from "../../components/HeroSection";
import { AnimatePresence, motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.3 },
  },
  exit: { opacity: 0 },
};

const sectionVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.5 } },
};

const CameraReadySubmissions = () => {
  return (
    <div className="bg-gray-100 min-h-screen">
      <head>
        <title>Camera Ready Submission - CVIP 2025 | IIT Ropar</title>
        <meta
          name="description"
          content="Camera Ready Submission guidelines and procedures for CVIP 2025 at IIT Ropar. Instructions for preparing final manuscripts, copyright forms, and submission process."
        />
        <meta
          name="keywords"
          content="CVIP 2025 camera ready submission, final manuscript, copyright form, Springer CCIS format, IIT Ropar"
        />
      </head>

      <HeroSection
        title="Camera Ready Submission"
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
          <motion.div
            variants={sectionVariants}
            className="bg-white p-6 md:p-8 rounded-xl shadow-lg mb-8"
          >
            {/* <ol className="mb-5 font-bold text-gray-700 space-y-2">
              <li>
                Registration and camera-ready submission portals open (Round 1):{" "}
                <span className="text-red-600">August 01, 2025</span>
              </li>
              <li>
                Deadline for early bird registration (Round 1):{" "}
                <span className="text-red-600">August 11, 2025</span>
              </li>
              <li>
                Deadline for camera-ready submission (Round 1):{" "}
                <span className="text-red-600">November 08, 2025</span>
              </li>
            </ol> */}
            <ol className="mb-5 font-bold text-gray-700 space-y-2">
              <li>Registration and Camera-ready Submission (Round 2):</li>
              <li className="ml-6">
                Deadline for Early Bird Registration:{" "}
                <span className="text-red-600 line-through">
                  November 06, 2025
                </span>
              </li>
              <li className="ml-6">
                Deadline for Camera-ready Submission:{" "}
                <span className="text-red-600 line-through">
                  November 08, 2025
                </span>
              </li>
            </ol>

            <p className="mb-5 text-gray-700">
              Each accepted paper must be accompanied by the author&apos;s
              registration. Papers that are not accompanied by the author
              registration will not be included in the conference proceedings
              and will not appear in the Springer CCIS series.
            </p>

            <ol className="mb-5 font-medium text-blue-600 space-y-2">
              <li>
                <a
                  href="/cvip2025/registrations"
                  className="hover:text-blue-800 hover:underline"
                >
                  Registration webpage
                </a>
              </li>
              <li>
                <a
                  href="#paper"
                  className="hover:text-blue-800 hover:underline"
                >
                  Instructions for preparing the final camera-ready paper
                </a>
              </li>
              <li>
                <a
                  href="#copyright"
                  className="hover:text-blue-800 hover:underline"
                >
                  Instructions for preparing the copyright form
                </a>
              </li>
              <li>
                <a
                  href="#steps"
                  className="hover:text-blue-800 hover:underline"
                >
                  Step-by-step procedure for uploading the camera-ready
                  submission
                </a>
              </li>
            </ol>

            <p className="text-gray-700">
              Read these instructions carefully and follow them exactly to
              minimize the problems and delays with the production of the
              conference proceedings.
            </p>
          </motion.div>

          <motion.section
            variants={sectionVariants}
            className="bg-gray-50 p-6 md:p-8 rounded-xl shadow-lg mb-8"
            id="paper"
          >
            <div className="text-center mb-6">
              <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-3">
                Instructions for preparing the final camera-ready paper
              </h2>
              <div className="h-[3px] w-20 bg-blue-600 mx-auto"></div>
            </div>

            <ol className="list-decimal space-y-4 pl-6 text-gray-700">
              <li>
                The deadline for camera-ready (round 2) submission is{" "}
                <span className="text-red-500 font-semibold line-through">
                  November 08, 2025, at 11:59 P.M. Pacific Time.
                </span>{" "}
                This deadline will not be extended. Papers submitted after the
                deadline may not be included in the conference proceedings.
              </li>
              <li>
                Authors should submit their accepted manuscript as per{" "}
                <a
                  href="https://www.springer.com/gp/computer-science/lncs/conference-proceedings-guidelines"
                  className="text-blue-600 hover:text-blue-800 hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Springer CCIS
                </a>{" "}
                format (
                <a
                  href="https://resource-cms.springernature.com/springer-cms/rest/v1/content/19238706/data/v5"
                  className="text-blue-600 hover:text-blue-800 hover:underline"
                >
                  Word
                </a>{" "}
                /{" "}
                <a
                  href="https://resource-cms.springernature.com/springer-cms/rest/v1/content/19238648/data/v8"
                  className="text-blue-600 hover:text-blue-800 hover:underline"
                >
                  LaTeX
                </a>
                ).
              </li>
              <li>
                Please make sure that the{" "}
                <span className="text-red-500 font-semibold">
                  similarity index
                </span>{" "}
                of your camera-ready submission is{" "}
                <span className="text-red-500 font-semibold">below 20%</span>{" "}
                (excluding the bibliography/references) and{" "}
                <span className="text-red-500 font-semibold">below 15%</span>{" "}
                for single source similarities, using standard plagiarism
                checking software (e.g., Turnitin, etc.), before submitting the
                camera-ready paper. Papers with a similarity score greater than
                20% in total and/or greater than 15% for a single source will
                not be included in the conference proceedings.
              </li>
              <li>
                Please include all authors&apos; details{" "}
                <span className="text-red-500 font-semibold">
                  (Name, Affiliation, and Email address)
                </span>{" "}
                in the final manuscript as mentioned in your initial submission.
                Kindly do not include Dr. / Mr. /Ms. etc. in any of the names
                mentioned in the manuscript.
              </li>
              <li>
                The page limit for all papers is{" "}
                <span className="text-red-500 font-semibold">21 pages</span>{" "}
                including figures, tables, equations, references,
                acknowledgments, etc. Note that there are extra-page charges if
                the page limit exceeds 15 pages. If the final manuscript in
                Springer provided format{" "}
                <span className="text-red-500 font-semibold">
                  exceeds 15 pages,
                </span>{" "}
                INR 2400 or USD 30 per extra page will be charged. No paper more
                than 21 pages will be considered.
              </li>
            </ol>
          </motion.section>

          <motion.section
            variants={sectionVariants}
            className="bg-white p-6 md:p-8 rounded-xl shadow-lg mb-8"
            id="copyright"
          >
            <div className="text-center mb-6">
              <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-3">
                Instructions for preparing the copyright form
              </h2>
              <div className="h-[3px] w-20 bg-blue-600 mx-auto"></div>
            </div>

            <ol className="list-decimal space-y-4 pl-6 text-gray-700">
              <li>
                Copyright form can be downloaded here ({" "}
                <a
                  href="https://docs.google.com/document/d/1a3mLHFRyhuJLR5SJv3H76lcNndrew5EH/edit?usp=sharing&ouid=108307146212663730473&rtpof=true&sd=true"
                  className="text-blue-600 hover:text-blue-800 hover:underline"
                  target="_blank"
                >
                  Word
                </a>
                {" / "}
                <a
                  href="https://drive.google.com/file/d/1-lfLlIfL-lbIgXt8IDRIvA8e0qY1Cg_s/view?usp=sharing"
                  className="text-blue-600 hover:text-blue-800 hover:underline"
                  target="_blank"
                >
                  PDF
                </a>
                ).
              </li>
              <li>
                Fill the following details as per the information submitted
                earlier to CVIP 2025.
                <ul className="mt-2 list-disc space-y-2 pl-6">
                  <li>
                    <b>First Page:</b> Proposed title of the contribution;
                    Author(s) Full Name(s); and Corresponding Author Name
                  </li>
                  <li>
                    <b>Last Page:</b> Sign the copyright form and fill the other
                    details such as date, address, E-mail id, name, etc.
                  </li>
                  <li>
                    Please don&apos;t change any pre-filled information in the
                    copyright form.
                  </li>
                  <li>
                    Any changes in the paper title and name of authors will not
                    be entertained.
                  </li>
                </ul>
              </li>
              <li>
                Sign the copyright form and fill the other details such as date,
                address, E-mail id, name, etc.
              </li>
              <li>
                Please don&apos;t change any pre-filled information in the
                copyright form.
              </li>
            </ol>
          </motion.section>

          <motion.section
            variants={sectionVariants}
            className="bg-gray-50 p-6 md:p-8 rounded-xl shadow-lg mb-8"
            id="steps"
          >
            <div className="text-center mb-6">
              <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-3">
                Step-by-step procedure for uploading the camera-ready submission
              </h2>
              <div className="h-[3px] w-20 bg-blue-600 mx-auto"></div>
            </div>

            <ol className="list-decimal space-y-4 pl-6 text-gray-700">
              <li>
                Following three files need to be submitted by{" "}
                <span className="text-red-500 font-semibold line-through">
                  November 08, 2025
                </span>{" "}
                on CMT portal.
                <ol className="mt-2 list-decimal space-y-2 pl-6">
                  <li>
                    Final Camera Ready Copy{" "}
                    <span className="text-red-500 font-semibold">
                      (in PDF format)
                    </span>{" "}
                    of accepted manuscript as per Springer CCIS format
                  </li>
                  <li>
                    Source Editable{" "}
                    <span className="text-red-500 font-semibold">
                      (Word/LaTeX format)
                    </span>{" "}
                    file of Camera Ready Copy (in Zip folder) with all
                    supporting files
                  </li>
                  <li>
                    Filled and Signed Copyright Form{" "}
                    <span className="text-red-500 font-semibold">
                      (in PDF format)
                    </span>
                  </li>
                  <li>
                    {" "}
                    <i>(Optional but desirable)</i> Response to Reviewers PDF -
                    mentioning briefly how you addressed some suggestions given
                    by reviewers for improving the manuscript or including
                    answers to their queries.
                  </li>
                </ol>
              </li>
              <li>
                The <b>filename</b> of your final Camera Ready Copy must be in
                the form{" "}
                <span className="text-red-500 font-semibold">xxx.pdf</span>{" "}
                where xxx is the three-digit paper ID (zero-padded if
                necessary). For example, if your{" "}
                <span className="text-red-500 font-semibold">
                  paper ID is 24
                </span>
                , the filename must be{" "}
                <span className="text-red-500 font-semibold">024.pdf.</span>
              </li>
              <li>
                Similarly, Source Editable Manuscript with all supporting files
                in ZIP folder must be in the form{" "}
                <span className="text-red-500 font-semibold">xxx.zip</span>{" "}
                where xxx is the three-digit paper ID (zero-padded if
                necessary). For example, if your{" "}
                <span className="text-red-500 font-semibold">
                  paper ID is 24
                </span>
                , the filename must be{" "}
                <span className="text-red-500 font-semibold">024.zip.</span>
              </li>
              <li>
                Similarly, the name of Copyright Form must be in the form{" "}
                <span className="text-red-500 font-semibold">CRF_xxx.pdf</span>{" "}
                where xxx is the three-digit paper ID (zero-padded if
                necessary). For example, if your{" "}
                <span className="text-red-500 font-semibold">
                  paper ID is 24
                </span>
                , the filename must be{" "}
                <span className="text-red-500 font-semibold">CRF_024.pdf.</span>
              </li>
              <li>
                Similarly, the name of Response to Reviewers PDF must be in the
                form{" "}
                <span className="text-red-500 font-semibold">
                  Response_xxx.pdf
                </span>{" "}
                where xxx is the three-digit paper ID (zero-padded if
                necessary). For example, if your{" "}
                <span className="text-red-500 font-semibold">
                  paper ID is 24
                </span>
                , the filename must be{" "}
                <span className="text-red-500 font-semibold">
                  Response_024.pdf.
                </span>
              </li>
              <li>
                Login to the CMT site:{" "}
                <a
                  className="text-blue-600 hover:text-blue-800 hover:underline"
                  href="https://cmt3.research.microsoft.com/CVIP2025"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  https://cmt3.research.microsoft.com/CVIP2025
                </a>
              </li>
              <li>
                In the <b>CMT CVIP 2025</b> &quot;
                <span className="text-red-500 font-semibold">
                  Author Console
                </span>
                &quot;, your accepted paper(s) will appear with a &quot;
                <span className="text-red-500 font-semibold">
                  Create Camera Ready Submission
                </span>
                &quot; link. Click on the &quot;
                <span className="text-red-500 font-semibold">
                  Create Camera Ready Submission
                </span>
                &quot; link to take you to the camera-ready submission page for
                your accepted paper.
              </li>
              <li>
                After reading the &quot;Welcome&quot; message on the
                camera-ready submission page, verify that the paper title and
                abstract are correct in the &quot;
                <span className="text-red-500 font-semibold">
                  Title and Abstract
                </span>
                &quot; section. Update if something in that regard was
                recommended by Reviewers or if required.
              </li>
              <li>
                Please verify that you UPLOAD the final files:
                <ul className="list-disc ml-6 mt-2 space-y-2">
                  <li>
                    Camera-ready paper (xxx.pdf){" "}
                    <span className="text-red-500 font-semibold">
                      [Mandatory]
                    </span>
                  </li>
                  <li>
                    Source files in zip format (xxx.zip){" "}
                    <span className="text-red-500 font-semibold">
                      [Mandatory]
                    </span>
                  </li>
                  <li>
                    Signed Copyright form (CRF_xxx.pdf){" "}
                    <span className="text-red-500 font-semibold">
                      [Mandatory]
                    </span>
                  </li>
                  <li>
                    Response to Reviewers document (Response_xxx.pdf){" "}
                    <span className="text-red-500 font-semibold">
                      [Optional]
                    </span>
                  </li>
                </ul>
                Ensure all filenames follow the specified format where xxx is
                your three-digit paper ID.
              </li>
              <li>
                Click the &quot;
                <span className="text-red-500 font-semibold">Submit</span>
                &quot; button or &quot;
                <span className="text-red-500 font-semibold">Save changes</span>
                &quot; button if you&apos;re editing a previous submission—at
                the bottom of the page to save all your changes. Unless you
                press the &quot;Submit&quot;/&quot;Save changes&quot; button,
                any changes you&apos;ve made to the camera-ready submission
                (including file uploads and changes to the title, abstract, and
                author list) will not be saved.
              </li>
            </ol>
          </motion.section>

          {/* Registration Payment and Form Section */}
          <motion.section
            variants={sectionVariants}
            className="bg-gray-50 p-6 md:p-8 rounded-xl shadow-lg"
            id="registration-form"
          >
            <div className="text-center mb-6">
              <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-3">
                Registration Payment & Form
              </h2>
              <div className="h-[3px] w-20 bg-blue-600 mx-auto mb-4"></div>
            </div>
            <p className="mb-3 text-gray-700 text-center">
              Complete the Registration Payment as mentioned in the{" "}
              <a
                href="/cvip2025/registrations"
                className="text-blue-600 hover:text-blue-800 underline"
                target="_self"
                rel="noopener noreferrer"
              >
                registrations webpage
              </a>{" "}
              and then submit the following Registration Form:
            </p>
            <div className="flex justify-center">
              <a
                href="https://tinyurl.com/cvip2025reg"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-800 underline text-lg font-semibold"
              >
                Registration Form
              </a>
            </div>
          </motion.section>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default CameraReadySubmissions;
