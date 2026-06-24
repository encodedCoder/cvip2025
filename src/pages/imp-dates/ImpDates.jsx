// import React from "react";
import HeroSection from "../../components/HeroSection";
import DatesTable from "../../components/DatesTable";
import AdditionalInfo from "../../components/imp-dates/AdditionalInfo";
import dates from "../../data/dates.json";

const ImpDates = () => {
  return (
    <div className="bg-gray-100 min-h-screen">
      <head>
        {/* Basic SEO meta tags */}
        <title>Important Dates - CVIP 2025 | IIT Ropar</title>
        <link
          rel="icon"
          type="image/svg+xml"
          href="/cvip2025/cvip2025-logo.png"
        />
        <meta
          name="description"
          content="Key dates for CVIP 2025 - Conference on Computer Vision, Image Processing and Deep Learning. Paper submission deadlines, notification dates, and conference schedule at IIT Ropar."
        />
        <meta
          name="keywords"
          content="CVIP 2025 dates, Computer Vision conference deadlines, Image Processing submission dates, IIT Ropar conference schedule, CVIP 2025 timeline"
        />

        {/* Open Graph meta tags */}
        <meta
          property="og:title"
          content="Important Dates - CVIP 2025 Conference"
        />
        <meta
          property="og:description"
          content="Key dates and deadlines for CVIP 2025 - Paper submissions, notifications, and conference schedule at IIT Ropar."
        />
        <meta property="og:type" content="website" />

        {/* Twitter Card meta tags */}
        <meta
          name="twitter:title"
          content="Important Dates - CVIP 2025 at IIT Ropar"
        />
        <meta
          name="twitter:description"
          content="View all important dates for CVIP 2025 - Paper submission deadlines, acceptance notifications, and conference dates."
        />
      </head>

      <HeroSection
        key={Math.random()}
        title="Important Dates"
        imageUrl="/iitropar-pics/iitropar-pic-7.jpg"
      />

      <div className="container mx-auto py-12 px-4 md:max-w-[80%] mx-w-[90%]">
        <DatesTable key={Math.random()} dates={dates} />
        <AdditionalInfo />
      </div>
    </div>
  );
};

export default ImpDates;
