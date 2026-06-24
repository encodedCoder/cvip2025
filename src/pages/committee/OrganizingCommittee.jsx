// import React, { useState, useEffect } from "react";
import MemberCard from "../../components/committee/MemberCard";
import HeroSection from "../../components/HeroSection";
import { motion } from "framer-motion";
// import { useState, useEffect } from "react";

const OrganizingCommittee = () => {
  const OrganizingMembers = [
    {
      title: "Patron",
      members: [
        {
          name: "Prof. B. B. Chaudhuri",
          role: "ISI Kolkata, India",
          image: "/committee/ProfBBChaudhuri.jpeg",
          link: "https://www.isical.ac.in/~bbc/",
        },
      ],
    },
    {
      title: "General Chairs",
      members: [
        {
          name: "Prof. Rajeev Ahuja",
          role: "Director, IIT Ropar, India",
          image: "/committee/rajeevahuja.jpg",
          link: "https://www.iitrpr.ac.in/director",
        },
        {
          name: "Prof. Guoying Zhao",
          role: "University of Oulu, Finland",
          image: "/committee/guoyingzhao.jpg",
          link: "https://www.oulu.fi/en/researchers/guoying-zhao",
        },
        {
          name: "Prof. R. Balasubramanian",
          role: "IIT Roorkee, India",
          image: "/committee/ProfRBalasubramanian.jpeg",
          link: "https://faculty.iitr.ac.in/cs/bala/",
        },
        {
          name: "Prof. Massimo Tistarelli",
          role: "University of Sassari, Italy",
          image: "/committee/MassimoTistarelli.jpg",
          link: "http://biometrics.uniss.it/lecturers/tistarelli/bio_tistarelli.php",
        },
        {
          name: "Prof. Venkatesh Babu",
          role: "IISc Bangalore, India",
          image: "/committee/venkateshbabu.jpg",
          link: "https://cds.iisc.ac.in/faculty/venky/",
        },
      ],
    },
    {
      title: "Conference Chairs",
      members: [
        {
          name: "Dr. Puneet Goyal",
          role: "IIT Ropar, India",
          image: "/committee/Puneet_img1.jpg",
          link: "http://cse.iitrpr.ac.in/dr-puneet-goyal",
        },
        {
          name: "Dr. Santosh Vipparthi",
          role: "IIT Ropar, India",
          image: "/committee/santoshvipparthi.jpg",
          link: "https://skvipparthi.github.io/",
        },
        {
          name: "Prof. Michael Blumenstein",
          role: "Pro VC, Univ. of Technology Sydney, Australia",
          image: "/committee/MichaelBlumenstein.jpg",
          link: "https://profiles.uts.edu.au/Michael.Blumenstein",
        },
        {
          name: "Prof. Aparajita Ojha",
          role: "IIITDM Jabalpur, India",
          image: "/committee/aparajitaojha.jpg",
          link: "http://cse.iiitdmj.ac.in/faculty_page.php?id=aojha@iiitdmj.ac.in",
        },
      ],
    },
    {
      title: "Conference Co-Chairs",
      members: [
        {
          name: "Prof. Sanjeev Kumar",
          role: "IIT Roorkee, India",
          image: "/committee/sanjeevkumar",
          link: "https://faculty.iitr.ac.in/ma/sanjeev_kumar/",
        },
        {
          name: "Prof. Gaurav Bhatnagar",
          role: "IIT Jodhpur, India",
          image: "/committee/ProfGauravBhatnagar.jpeg",
          link: "http://home.iitj.ac.in/~goravb/",
        },
        {
          name: "Dr. Abhinav Kumar",
          role: "IIT Ropar, India",
          image: "/committee/abhinav-kumar.jpg",
          link: "https://www.iitrpr.ac.in/saide/profile.faculty.php?mail=abhinavk%40iitrpr.ac.in",
        },
        {
          name: "Dr. Jagadeesh Kakarla",
          role: "IIITDM Kancheepuram, India",
          image: "/committee/jagdeeshkakarla.jpeg",
          link: "https://www.iiitdm.ac.in/people/faculty/jagadeeshk@iiitdm.ac.in",
        },
        {
          name: "Dr. Deep Gupta",
          role: "VNIT Nagpur, India",
          image: "/committee/DrDeepGupta.jpeg",
          link: "https://vnit.ac.in/engineering/ece/dr-deep-gupta/",
        },
        {
          name: "Dr. Shiv Ram Dubey",
          role: "IIIT Allahabad, India",
          image: "/committee/srdubey.jpg",
          link: "https://it.iiita.ac.in/?pg=facultypage&uid=srdubey",
        },
      ],
    },
    {
      title: "Sponsorship Chairs",
      members: [
        {
          name: "Dr. Santosh Vipparthi",
          role: "IIT Ropar, India",
          image: "/committee/santoshvipparthi.jpg",
          link: "https://skvipparthi.github.io/",
        },
      ],
    },
    {
      title: "Workshop Chairs",
      members: [
        {
          name: "Dr. Shijian Lu",
          role: "NTU, Singapore",
          image: "/committee/shijian.png",
          link: "https://personal.ntu.edu.sg/shijian.lu/",
        },
        {
          name: "Dr. Brojeshwar Bhowmick",
          role: "TCS Research, Kolkata, India",
          image: "/committee/Brojo_bg_blur.png",
          link: "https://sites.google.com/view/brojeshwar/home",
        },
        {
          name: "Dr. Kapil Rana",
          role: "TIET Patiala, India",
          image: "/committee/kapilrana.jpg",
          link: "https://csed.thapar.edu/facultydetails/MTY5MQ==",
        },
        {
          name: "Dr. Prashant Patil",
          role: "IIT Guwahati, India",
          image: "/committee/Prashant_W_Patil.jpg",
          link: "https://www.iitg.ac.in/iitg_faculty_details?name=Prashant%20W-Patil&fac=R0kwb0VGbHFQQmxGait5bEs4U3UyZz09",
        },
      ],
    },
    {
      title: "Publications Chairs",
      members: [
        {
          name: "Dr. Abhinav Dhall",
          role: "Monash University, Australia",
          image: "/committee/abhinavdhall.jpg",
          link: "https://sites.google.com/site/dhallabhinav",
        },
        {
          name: "Dr. Krishan Berwal",
          role: "MCTE Mhow, India",
          image: "/committee/DrKrishanBerwal.jpg",
          link: "https://dr-kk.github.io/-/index.html",
        },
        {
          name: "Dr. Neeraj Goel",
          role: "IIT Ropar, India",
          image: "/committee/neerajgoel.jpg",
          link: "https://sites.google.com/view/neerajgoel",
        },
      ],
    },
    {
      title: "TPC",
      members: [
        {
          name: "Prof. Rama Krishna Sai Gorthi",
          role: "IIT Tirupati, India",
          image: "/committee/DrRamakrishnaGorti.jpeg",
          link: "https://sites.google.com/view/ramakrishnasaigorthi/Home",
        },
        {
          name: "Prof. Vivek Kanhangad",
          role: "IIT Indore, India",
          image: "/committee/DrVivekKanhangad.jpg",
          link: "https://people.iiti.ac.in/~kvivek/",
        },
        {
          name: "Dr. Deepti R. Bathula",
          role: "IIT Ropar, India",
          image: "/committee/deepti_bathula.png",
          link: "https://drbathula.github.io/",
        },
        {
          name: "Dr. Mukesh Saini",
          role: "IIT Ropar, India",
          image: "/committee/mukesh_saini.png",
          link: "https://cse.iitrpr.ac.in/mukesh/",
        },
        {
          name: "Dr. Satish Kumar Singh",
          role: "IIIT Allahabad, India",
          image: "/committee/Satish.png",
          link: "https://cvbl.iiita.ac.in/sks/",
        },
        {
          name: "Dr. Harkeerat Kaur",
          role: "IIT Jammu, India",
          image: "/committee/DrHarkeeratKaur.jpg",
          link: "https://iitjammu.ac.in/computer_science_engineering/faculty-list/~harkeeratkaur",
        },
        {
          name: "Dr. Shitala Prasad",
          role: "IIT Goa, India",
          image: "/committee/DrShitalaPrasad.jpg",
          link: "https://iitgoa.ac.in/CS-faculty-profile/?uid=shitala&&exp=CS",
        },
        {
          name: "Dr. Sudhakar Kumawat",
          role: "IIT (ISM) Dhanbad, India",
          image: "/committee/sudhakar_kumawat.jpg",
          link: "https://www.iitism.ac.in/faculty-details?faculty=sudhakar",
        },
        {
          name: "Dr. Amitesh Singh Rajput",
          role: "BITS Pilani & NLIU Bhopal, India",
          image: "/committee/DrAmiteshSinghRajput.jpg",
          link: "https://sites.google.com/site/amiteshrajput/",
        },
        {
          name: "Dr. Gurinder Singh",
          role: "Cleveland Clinic, Ohio, USA",
          image: "/committee/gurinder_singh.jpg",
          link: "https://www.linkedin.com/in/gurinder-singh-012316b5/",
        },
        {
          name: "Dr. Priyanka Kokil",
          role: "IIITDM Kancheepuram, India",
          image: "/committee/priyankakokil.jpeg",
          link: "https://www.iiitdm.ac.in/people/faculty/priyanka@iiitdm.ac.in",
        },
        {
          name: "Dr. Pushpendra Kumar",
          role: "MANIT Bhopal, India",
          image: "/committee/DrPushpendraKumar.jpeg",
          link: "https://www.manit.ac.in/content/dr-pushpendra-kumar",
        },
        {
          name: "Dr. Snehasis Mukherjee",
          role: "Shiv Nadar Institution of Eminence, Delhi NCR, India",
          image: "/committee/snehasis_mukherjee.webp",
          link: "https://snu.edu.in/faculty/snehasis_mukherjee/",
        },
        {
          name: "Dr. Vivekraj V K",
          role: "IIIT Dharwad, India",
          image: "/committee/DrVivekrajVK.jpg",
          link: "https://vivekrajvk.github.io/",
        },
      ],
    },
    {
      title: "Publicity Chairs",
      members: [
        {
          name: "Dr. Manisha Verma",
          role: "IIT (ISM) Dhanbad, India",
          image: "/committee/publicity_chairs/DrManishaVerma.webp",
          link: "https://sites.google.com/site/manishaverma89/home",
        },
        {
          name: "Prof. P. Prakash",
          role: "MIT, Anna University, Chennai, India",
          image: "/committee/publicity_chairs/ProfPPrakash.png",
          link: "https://annauniv.irins.org/profile/117838#personal_information_panel",
        },
      ],
    },
    {
      title: "Local Organizing Committee",
      members: [
        {
          name: "Dr. Shweta Jain",
          role: "IIT Ropar, India",
          image: "/committee/shweta-jain.png",
          link: "https://www.iitrpr.ac.in/saide/profile.faculty.php?mail=shwetajain%40iitrpr.ac.in",
        },
        {
          name: "Dr. T.V. Kalyan",
          role: "IIT Ropar, India",
          image: "/committee/DrTVKalyan.jpg",
          link: "https://sites.google.com/view/kalyantv?pli=1",
        },
        {
          name: "Dr. Sujata Pal",
          role: "IIT Ropar, India",
          image: "/committee/DrSujataPal.jpg",
          link: "https://sites.google.com/view/sujatapal/",
        },
        {
          name: "Dr. Sukrit Gupta",
          role: "IIT Ropar, India",
          image: "/committee/sukritgupta.jpg",
          link: "https://sites.google.com/site/sukritsite/",
        },
      ],
    },
    // {
    //   title: "Student Lead Volunteers",
    //   members: [
    //     {
    //       name: "Usma Niyaz",
    //       role: "PhD Scholar, CSE, IIT Ropar",
    //       image: "/committee/lead_volunteers/usma.png",
    //       link: "https://www.linkedin.com/in/usma-niyaz-2ab709134/",
    //     },
    //     {
    //       name: "Hadia Showkat Kawoosa",
    //       role: "PhD Scholar, CSE, IIT Ropar",
    //       image: "/committee/lead_volunteers/hadia.png",
    //       link: "https://www.linkedin.com/in/hadia-kawoosa-560ba5214/",
    //     },
    //     {
    //       name: "Suresh",
    //       role: "PhD Scholar, CSE, IIT Ropar",
    //       image: "/committee/lead_volunteers/suresh.png",
    //       link: "https://www.linkedin.com/in/encodedcoder/",
    //     },

    //     {
    //       name: "Maninder Kaur",
    //       role: "PhD Scholar, CSE, IIT Ropar",
    //       image: "/committee/lead_volunteers/maninder.png",
    //       link: "https://www.linkedin.com/in/maninder1705/",
    //     },

    //     {
    //       name: "Riya Goyal",
    //       role: "PhD Scholar, CSE, IIT Ropar",
    //       image: "/committee/lead_volunteers/riya.png",
    //       link: "https://www.linkedin.com/in/riya-goyal-299642194/",
    //     },
    //   ],
    // },
  ];

  // const [isClient, setIsClient] = useState(false);

  // useEffect(() => {
  //   setIsClient(true);
  // }, []);

  // if (!isClient) return null;

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-6">
      <HeroSection
        title="Organizing Committee"
        imageUrl="/iitropar-pics/iitropar-pic-7.jpg"
      />

      {OrganizingMembers.map((group, index) => (
        <div key={index} className="text-center mt-12 mb-32">
          <h2 className="text-2xl sm:text-3xl font-bold text-red-500 mb-6">
            {group.title}
          </h2>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-wrap justify-center gap-6 container mx-auto mt-4"
          >
            {group.members.map((member, index) => (
              <MemberCard
                key={index}
                name={member.name}
                role={member.role}
                image={member.image}
                link={member.link}
              />
            ))}
          </motion.div>
        </div>
      ))}
    </div>
  );
};

export default OrganizingCommittee;
