import React from "react";

const Map = () => {
  return (
    <div className="relative w-full h-96 rounded-lg shadow-md overflow-hidden">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d812.9603026003164!2d76.473207!3d30.967269000000005!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390555fd2ad2dee5%3A0x56ce16cc4c9493c7!2sAuditorium%20IIT%20ROPAR!5e1!3m2!1sen!2sin!4v1762339471285!5m2!1sen!2sin"
        width="80%"
        height="100%"
        allowFullScreen=""
        referrerPolicy="no-referrer-when-downgrade"
        className="border-0 mx-auto"
      ></iframe>
    </div>
  );
};

export default Map;
