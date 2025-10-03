import React, { useEffect } from "react";
import Slider from "react-slick";
import AOS from "aos";

import "aos/dist/aos.css";
import "animate.css";

// Partner logos (transparent versions)
import img1 from "../../images/our-partner-img/1.png";
import img2 from "../../images/our-partner-img/2.jpg";
import img3 from "../../images/our-partner-img/3.jpg";
import img4 from "../../images/our-partner-img/4.jpg";
import img5 from "../../images/our-partner-img/5.png";

const partners = [
  { id: 1, name: "Zoho", logo: img1 },
  { id: 2, name: "Workato", logo: img2 },
  { id: 3, name: "IBM", logo: img3 },
  { id: 4, name: "USA Govt", logo: img4 },
  { id: 5, name: "AWS", logo: img5 },
];

const OurPartners = () => {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: false, // 🔄 allow re-trigger every time
      easing: "ease-in-out",
    });

    // Refresh AOS on resize
    const handleResize = () => AOS.refresh();
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const sliderSettings = {
    infinite: true,
    speed: 500,
    slidesToShow: 5,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2500,
    arrows: false,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 3 } }, // tablet
      { breakpoint: 640, settings: { slidesToShow: 2 } }, // mobile
    ],
    afterChange: () => {
      AOS.refreshHard(); // 🔥 force AOS to recalc after each slide
    },
  };

  return (
    <section className="features-area pt-80 pb-50 bg-f7fafd">
      <div className="container">
        {/* Title Section */}
        <div
          className="section-title animate__animated animate__fadeInUp"
          data-aos="fade-up"
        >
          <h2>Our Partners</h2>
          <div className="bar"></div>
          <p>
            We collaborate with industry-leading partners to deliver trusted,
            innovative, and scalable solutions.
          </p>
        </div>

        {/* Slider */}
        <Slider {...sliderSettings}>
          {partners.map((partner, index) => (
            <div
              key={partner.id}
              data-aos="fade-up"
              data-aos-delay={index * 100} // stagger effect
            >
              <img
                src={partner.logo}
                alt={partner.name}
                style={{height : "150px", width : "150px"}}
                className="h-20 object-contain grayscale hover:grayscale-0 transition duration-500"
              />
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default OurPartners;
