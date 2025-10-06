import React from "react";
import Layout from "../components/_App/layout";
import Seo from "../components/_App/seo";
import Navbar from "../components/_App/Navbar";
import Footer from "../components/_App/Footer";
import PageBanner from "../components/Common/PageBanner";
import { Link } from "gatsby";
import TraceablePointer from "../components/ITStartup/TraceablePointer";
import RetailImg from "../images/retailcardimg.png";
import manufacturingImg from "../images/manufacturingcardimg.jpg";
import insuranceImg from "../images/insurancecardimg.jpg";

import transportationImg from "../images/transportationcardimg.jpg";


// Service Images
import ServiceImage1 from "../images/services-image/service-image1.png";
import ServiceImage2 from "../images/services-image/service-image2.png";
import ServiceImage3 from "../images/services-image/service-image3.png";
import ServiceImage4 from "../images/services-image/service-image4.png";
import ServiceImage5 from "../images/services-image/service-image5.png";
import ServiceImage6 from "../images/services-image/service-image6.png";

// Shape Images
import Shape1 from "../images/shape1.png";
import Shape2 from "../images/shape2.svg";
import Shape3 from "../images/shape3.svg";
import Shape4 from "../images/shape4.svg";

const ServicesPage2 = () => (
  <Layout>
    <Navbar />
    <TraceablePointer />

    {/* <PageBanner pageTitle="Services Style Two" /> */}

    <div className="ml-services-area ptb-80">
      <div className="container">
        <div className="section-title pt-5">
          <h2>Industries & Domains</h2>
          <div className="bar"></div>
          <p>
            We deliver tailored IT solutions across diverse industries, helping
            businesses innovate, optimize operations, and achieve sustainable
            growth.
          </p>
        </div>

        <div className="row justify-content-center">
          <div className="col-lg-4 col-sm-6">
            <div className="single-ml-services-box">
              <div className="image">
                <img src={ServiceImage1} alt="Service" />
              </div>
              <h3>
                <Link to="/financial">Financial</Link>
              </h3>
              <p>
                We deliver secure IT solutions for financial firms, ensuring
                smooth digital operations, compliance, automation, and strong
                data protection.
              </p>
            </div>
          </div>

          <div className="col-lg-4 col-sm-6">
            <div className="single-ml-services-box">
              <div className="image">
                <img src={ServiceImage2} alt="Service" />
              </div>
              <h3>
                <Link to="/accounting">Accounting</Link>
              </h3>
              <p>
                Our IT tools support accounting professionals with automation,
                reliable data management, secure systems, and improved client
                services.
              </p>
            </div>
          </div>

          <div className="col-lg-4 col-sm-6">
            <div className="single-ml-services-box">
              <div className="image">
                <img src={insuranceImg} alt="Service" />
              </div>
              <h3>
                <Link to="/insurance">Insurance</Link>
              </h3>
              <p>
                We provide modern IT services for insurance firms, improving
                claims handling, customer experiences, security, and business
                performance.
              </p>
            </div>
          </div>

          <div className="col-lg-4 col-sm-6">
            <div className="single-ml-services-box">
              <div className="image">
                <img src={transportationImg} alt="Service" />
              </div>
              <h3>
                <Link to="/transportation">Transportation</Link>
              </h3>
              <p>
                We enable transportation businesses with smart IT solutions that
                optimize logistics, improve efficiency, tracking, and overall
                service delivery.
              </p>
            </div>
          </div>

          <div className="col-lg-4 col-sm-6">
            <div className="single-ml-services-box">
              <div className="image">
                <img src={manufacturingImg} alt="Service" />
              </div>
              <h3>
                <Link to="/manufacturing">Manufacturing</Link>
              </h3>
              <p>
                We help manufacturers adopt IT-driven automation, efficient
                workflows, productivity tools, and advanced systems for industry
                growth.
              </p>
            </div>
          </div>

          <div className="col-lg-4 col-sm-6">
            <div className="single-ml-services-box">
              <div className="image">
                <img src={RetailImg} alt="Service" />
              </div>
              <h3>
                <Link to="/retail">Retail</Link>
              </h3>
              <p>
                Our IT services empower retail businesses with digital
                platforms, efficient operations, customer engagement, and
                seamless business growth.
              </p>
            </div>
          </div>

          <div className="col-lg-4 col-sm-6">
            <div className="single-ml-services-box">
              <div className="image">
                <img src={ServiceImage3} alt="Service" />
              </div>
              <h3>
                <Link to="/healthcare&medical">Healthcare & Medical</Link>
              </h3>
              <p>
                We support healthcare organizations with IT systems that improve
                patient care, strengthen security, and enhance operational
                efficiency.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Shape Images */}
      <div className="shape1">
        <img src={Shape1} alt="shape" />
      </div>
      <div className="shape2 rotateme">
        <img src={Shape2} alt="shape" />
      </div>
      <div className="shape3">
        <img src={Shape3} alt="shape" />
      </div>
      <div className="shape4">
        <img src={Shape4} alt="shape" />
      </div>
      <div className="shape7">
        <img src={Shape4} alt="shape" />
      </div>
      <div className="shape8 rotateme">
        <img src={Shape2} alt="shape" />
      </div>
    </div>

    <Footer />
  </Layout>
);

export const Head = () => <Seo title="Industries" />;

export default ServicesPage2;
