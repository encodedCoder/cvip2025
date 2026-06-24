// import React from "react";
import Carousel from "../../components/home/carousel/Carousel";
import ConferenceDetails from "../../components/home/ConferenceDetails";
import AboutIITRopar from "../../components/home/AboutIITRopar";
// import SponsorsSection from "../../components/home/SponsorsSection";
import Sponsors from "../../components/home/Sponsors";
import EventCountDown from "../../components/home/EventCountDown";
import DatesTable from "../../components/DatesTable";
import dates from "../../data/dates.json";

const HomePage = () => {
  return (
    <>
      <head>
        <title>
          CVIP 2025 - Conference on Computer Vision and Image Processing | IIT
          Ropar
        </title>
        <link
          rel="icon"
          type="image/svg+xml"
          href="/cvip2025/cvip2025-logo.png"
        />
        <meta
          name="description"
          content="CVIP 2025 at IIT Ropar: Conference on Computer Vision, Image Processing and Deep Learning. December 10-13, 2025. Submit papers by May 05, 2025."
        />
        <meta
          name="keywords"
          content="CVIP 2025, Computer Vision Conference, Image Processing Conference, IIT Ropar Conference, AI Research Conference, Deep Learning Conference India"
        />

        {/* Page-specific Open Graph tags */}
        <meta
          property="og:title"
          content="CVIP 2025 - Computer Vision Conference at IIT Ropar"
        />
        <meta
          property="og:description"
          content="Join CVIP 2025, India's premier conference on Computer Vision, Image Processing and Deep Learning at IIT Ropar, December 10-13, 2025."
        />
        <meta property="og:type" content="website" />

        {/* Page-specific Twitter Card tags */}
        <meta
          name="twitter:title"
          content="CVIP 2025 - Computer Vision Conference at IIT Ropar"
        />
        <meta
          name="twitter:description"
          content="Join CVIP 2025, India's premier conference on Computer Vision and Image Processing, December 10-13, 2025."
        />

        {/* Structured data for better search engine understanding */}
        <script type="application/ld+json">
          {`
            {
              "@context": "https://schema.org",
              "@type": "Event",
              "name": "CVIP 2025",
              "description": "Conference on Computer Vision, Image Processing and Deep Learning",
              "startDate": "2025-12-10",
              "endDate": "2025-12-13",
              "location": {
                "@type": "Place",
                "name": "IIT Ropar",
                "address": {
                  "@type": "PostalAddress",
                  "addressLocality": "Ropar",
                  "addressRegion": "Punjab",
                  "addressCountry": "India",
                  "postalCode": "141001"
                }
              },
              "organizer": {
                "@type": "Organization",
                "name": "IIT Ropar",
                "url": "https://iitrpr.ac.in/"
              }
            }
          `}
        </script>
      </head>
      <div className="w-full">
        <Carousel />
        <ConferenceDetails />
        <Sponsors />
        <EventCountDown
          eventStartDate="2025-12-10T00:00:00"
          eventEndDate="2025-12-13T00:00:00"
        />
        <div className="container mx-auto py-12 px-4 md:max-w-[80%] mx-w-[90%]">
          <DatesTable key={Math.random()} dates={dates} />
        </div>
        <AboutIITRopar />
        {/* <SponsorsSection /> */}
      </div>
    </>
  );
};

export default HomePage;
