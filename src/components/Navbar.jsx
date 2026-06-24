import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const Navbar = ({ isMobile, closeMenu }) => {
  const [dropdownIndex, setDropdownIndex] = useState(null);
  const location = useLocation();

  const handleMouseEnter = (index) => {
    if (!isMobile) setDropdownIndex(index);
  };

  const handleMouseLeave = () => {
    if (!isMobile) setDropdownIndex(null);
  };

  const handleClick = (index) => {
    if (isMobile) {
      setDropdownIndex(dropdownIndex === index ? null : index);
    }
  };

  const handleLinkClick = (hasDropdown = false) => {
    // Only close menu if it's not a dropdown item or if it's a dropdown sub-item
    if (isMobile && closeMenu && !hasDropdown) {
      closeMenu();
    }
  };

  // Helper function to check if a URL is external
  const isExternal = (url) => /^https?:\/\//.test(url);

  // Helper function to check if a link is a file (PDF, doc, etc.)
  const isFileLink = (url) => /\.(pdf|doc|docx|ppt|pptx|xls|xlsx)$/i.test(url);

  // Helper function to check if a link is active
  const isActiveLink = (link) => {
    if (!link || link === "#") return false;
    return location.pathname === link;
  };

  // Helper function to check if any dropdown item is active
  const isDropdownActive = (dropdown) => {
    if (!dropdown) return false;
    return dropdown.some((item) => isActiveLink(item.link));
  };

  const tabs = [
    // { label: "Home", link: "/" },
    { label: "Keynotes", link: "/key-notes" },
    { label: "Awards", link: "/awards" },
    {
      label: "Program",
      dropdown: [
        {
          label: "Program Overview",
          link: "https://docs.google.com/spreadsheets/d/1Gks_2rXhL25L8i9UvlmlGgsrd5H_BH57RFZFV-cOLKI/edit?usp=sharing",
        },
        {
          label: "Sessions Detailed Schedule",
          link: "https://iitrpr.ac.in/cvip2025/schedule-pdfs/CVIP-2025Schedulev1.pdf",
        },
        {
          label: "Quantum Workshop",
          link: "https://skvipparthi.com/Qworkshop.html",
        },
        {
          label: "Presentation Schedule",
          link: "https://docs.google.com/spreadsheets/d/1Gks_2rXhL25L8i9UvlmlGgsrd5H_BH57RFZFV-cOLKI/edit?gid=345563849#gid=345563849",
        },
        {
          label: "CVIP 2026 Bidding",
          link: "https://forms.gle/ZwncEBE2tBFAAzh37",
        },
      ],
    },
    {
      label: "Venue & Travel",
      dropdown: [
        { label: "Conference Venue", link: "/venue&travel/conference-venue" },
        {
          label: "Helpful Information for Travel and Accommodation",
          link: "https://docs.google.com/spreadsheets/d/1jm7ipaRLh10Fz059RM-HGOcOsKBkbreylj_0uwgIp4w/edit?gid=632798420#gid=632798420",
        },
        // { label: "Accomodation", link: "/venue&travel/accomodation" },
        { label: "How to Reach?", link: "/venue&travel/how-to-reach" },
        {
          label: "Tourist Places Nearby",
          link: "/venue&travel/tourist-places-nearby",
        },
      ],
    },
    {
      label: "Submissions",
      dropdown: [
        { label: "Call for Papers", link: "/submissions/call-for-papers" },
        { label: "Author Guidelines", link: "/submissions/author-guidelines" },
        {
          label: "Camera Ready Submission",
          link: "/submissions/camera-ready-submissions",
        },
        { label: "Registrations", link: "/registrations" },
      ],
    },
    {
      label: "Committee",
      dropdown: [
        {
          label: "Organizing Committee",
          link: "/committee/organizing-committee",
        },
        { label: "Advisory Committee", link: "/committee/advisory-committee" },
        { label: "Steering Committee", link: "/committee/steering-committee" },
      ],
    },
    { label: "Sponsorships", link: "/sponsorships" },
    // { label: "Registrations", link: "/registrations" },
    {
      label: "Archive",
      dropdown: [
        {
          label: "Past Proceedings",
          link: "https://link.springer.com/conference/cvip",
        },
        { label: "2024", link: "https://cvip2024.iiitdm.ac.in/" },
        { label: "2023", link: "https://iitjammu.ac.in/cvip2023/index.html" },
        { label: "2022", link: "https://vnit.ac.in/cvip2022/index.php" },
        {
          label: "2021",
          link: "https://link.springer.com/book/10.1007/978-3-031-11346-8",
        },
        { label: "2020", link: "https://cvip2020.iiita.ac.in/" },
      ],
    },
  ];

  const navClasses = isMobile
    ? "flex flex-col space-y-2 max-h-[80vh] overflow-y-auto thin-scrollbar"
    : "flex justify-center space-x-6";

  const dropdownClasses = isMobile
    ? "relative left-4 rounded-md max-h-65 overflow-y-auto shadow-lg bg-gray-50 max-w-[80vw]"
    : "absolute left-0 bg-white rounded-md shadow-xl py-2 z-10 w-48 max-h-65 overflow-y-auto thin-scrollbar";

  // Function to get link classes with active state
  const getLinkClasses = (link, dropdown = null) => {
    const isActive =
      isActiveLink(link) || (dropdown && isDropdownActive(dropdown));

    if (isMobile) {
      return `w-full px-4 py-2 block hover:bg-gray-100 ${
        isActive ? "bg-blue-100 text-blue-700 font-semibold" : ""
      }`;
    } else {
      return `text-gray-800 hover:text-blue-600 font-medium ${
        isActive ? "text-blue-600 font-semibold border-b-2 border-blue-600" : ""
      }`;
    }
  };

  // Function to get dropdown item classes with active state
  const getDropdownItemClasses = (link) => {
    const isActive = isActiveLink(link);
    return `block px-4 py-2 text-gray-700 hover:text-blue-600 ${
      isActive ? "bg-blue-50 text-blue-700 font-semibold" : ""
    }`;
  };
  return (
    <nav className="flex-grow w-full">
      <div className={isMobile ? "max-h-[80vh] overflow-y-auto" : ""}>
        <ul className={navClasses}>
          {tabs.map((tab, index) => (
            <li
              key={index}
              className={`relative group ${isMobile ? "w-full" : ""}`}
              onMouseEnter={() => handleMouseEnter(index)}
              onMouseLeave={handleMouseLeave}
            >
              <div
                className={`flex items-center justify-between ${
                  isMobile ? "px-4 py-2 hover:bg-gray-100" : ""
                }`}
              >
                {tab.link && isExternal(tab.link) ? (
                  <a
                    href={tab.link}
                    onClick={() => handleLinkClick(!!tab.dropdown)}
                    className={getLinkClasses(tab.link, tab.dropdown)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {tab.label}
                  </a>
                ) : tab.dropdown && isMobile ? (
                  // For mobile dropdown items, make the text clickable to toggle dropdown
                  <button
                    onClick={() => handleClick(index)}
                    className={`${getLinkClasses(
                      tab.link,
                      tab.dropdown
                    )} text-left flex-grow`}
                  >
                    {tab.label}
                  </button>
                ) : (
                  <Link
                    to={tab.link || "#"}
                    onClick={() => handleLinkClick(!!tab.dropdown)}
                    className={getLinkClasses(tab.link, tab.dropdown)}
                  >
                    {tab.label}
                  </Link>
                )}

                {tab.dropdown && (
                  <button
                    className="ml-2 focus:outline-none"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      handleClick(index);
                    }}
                  >
                    {dropdownIndex === index ? (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                    ) : (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    )}
                  </button>
                )}
              </div>

              {tab.dropdown && dropdownIndex === index && (
                <ul className={dropdownClasses}>
                  {tab.dropdown.map((item, subIndex) => (
                    <li
                      key={subIndex}
                      className={`hover:bg-gray-100 ${isMobile ? "pl-8" : ""}`}
                    >
                      {tab.label !== "Year" ? (
                        isExternal(item.link) || isFileLink(item.link) ? (
                          <a
                            href={item.link}
                            onClick={() => handleLinkClick(false)}
                            className={getDropdownItemClasses(item.link)}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {item.label}
                          </a>
                        ) : (
                          <Link
                            to={item.link}
                            onClick={() => handleLinkClick(false)}
                            className={getDropdownItemClasses(item.link)}
                          >
                            {item.label}
                          </Link>
                        )
                      ) : (
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block px-4 py-2 text-gray-700 hover:text-blue-600"
                          onClick={() => handleLinkClick(false)}
                        >
                          {item.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
