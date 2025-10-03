import React from "react";

// Partner logos
import img1 from "../../images/top-organization/1.png";
import img2 from "../../images/top-organization/2.png";
import img3 from "../../images/top-organization/3.png";
import img4 from "../../images/top-organization/4.png";
import img5 from "../../images/top-organization/5.png";
import img6 from "../../images/top-organization/6.png";
import img7 from "../../images/top-organization/7.png";
import img8 from "../../images/top-organization/8.png";
import img9 from "../../images/top-organization/9.png";
import img11 from "../../images/top-organization/11.png";
import img12 from "../../images/top-organization/12.png";
import img13 from "../../images/top-organization/13.png";


const logos = [
  img1,
  img2,
  img4,
  img6,
  img3,
  img5,
  img7,
  img8,
  img9,
  img11,
  img12,
  img13,
];

const TopOrganizations = () => {
  return (
    <section className="features-area pt-80 pb-50 bg-f7fafd relative">
      <div className="container">
        {/* Section Title */}
        <div
          className="section-title animate__animated animate__fadeInUp mb-4"
          data-aos="fade-up"
        >
          <h2>We have worked with some of the Top Organizations</h2>
          <div className="bar"></div>
          <p className="">
            Collaborating with globally recognized organizations to deliver
            trusted, innovative, and scalable solutions.
          </p>
        </div>

        {/* Infinite Scrolling Logos */}
        <div className="overflow-hidden top-organization-description w-full group">
          <div className="animate-marquee flex whitespace-nowrap mx-auto max-w-screen-lg group-hover:pause-marquee">
            {logos.concat(logos).map((logo, idx) => (
              <div
                key={idx}
                className="flex justify-center items-center px-4 sm:px-6"
              >
                <img
                  src={logo}
                  alt={`Partner ${idx}`}
                  style={{height : "150px", width : "150px"}}
                  className="max-h-12 sm:max-h-14 md:max-h-10 grayscale hover:grayscale-0 transition duration-500"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TopOrganizations;
