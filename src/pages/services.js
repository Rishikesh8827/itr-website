import React from "react";
import Layout from "../components/_App/layout";
import Seo from "../components/_App/seo";
import Navbar from "../components/_App/Navbar";
import Footer from "../components/_App/Footer";
import PageBanner from "../components/Common/PageBanner";
import { Link } from "gatsby";
import * as Icon from "react-feather";
import TraceablePointer from "../components/ITStartup/TraceablePointer";

// Service Images
import Icon4 from "../images/icon4.png";
import Icon5 from "../images/icon5.png";
import Icon6 from "../images/icon6.png";
import Icon7 from "../images/icon7.png";

// Shape Images
import Shape1 from "../images/shape1.png";
import Shape2 from "../images/shape2.svg";
import Shape3 from "../images/shape3.svg";
import Shape4 from "../images/shape4.svg";

const ServicesPage3 = () => (
  <Layout>
    <Navbar />
    <TraceablePointer />

    <PageBanner pageTitle="Services" />

    <div className="solutions-area ptb-80">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-3 col-sm-6 col-md-6">
            <div className="single-solutions-box">
              <div className="icon">
                <img src={Icon4} alt="Icon" />
              </div>
              <h3>
                <Link to="/service-software">Software Development</Link>
              </h3>
              <p>
                Unlock Your Business Potential with Tailored Custom Application
                Development Services
              </p>

              <Link to="/service-software" className="learn-more-btn">
                <Icon.PlusCircle /> Learn More
              </Link>
            </div>
          </div>

          <div className="col-lg-3 col-sm-6 col-md-6">
            <div className="single-solutions-box">
              <div className="icon">
                <img src={Icon5} alt="Icon" />
              </div>
              <h3>
                <Link to="/service-mobile">Mobile Application</Link>
              </h3>
              <p>
                Revolutionize Your Business with Cutting-Edge Mobile App
                Development Services
              </p>

              <Link to="/service-mobile" className="learn-more-btn">
                <Icon.PlusCircle /> Learn More
              </Link>
            </div>
          </div>

          <div className="col-lg-3 col-sm-6 col-md-6">
            <div className="single-solutions-box">
              <div className="icon">
                <img src={Icon6} alt="Icon" />
              </div>
              <h3>
                <Link to="/service-webApplications">Web Applications</Link>
              </h3>
              <p>
                Unleash Your Online Potential: Professional Web Design and
                Development Services
              </p>

              <Link to="/service-webApplications" className="learn-more-btn">
                <Icon.PlusCircle /> Learn More
              </Link>
            </div>
          </div>

          <div className="col-lg-3 col-sm-6 col-md-6">
            <div className="single-solutions-box">
              <div className="icon">
                <img src={Icon7} alt="Icon" />
              </div>
              <h3>
                <Link to="/service-migrationAWS">Migration On AWS</Link>
              </h3>
              <p>
                Unlock the Power of the Cloud: Effortlessly Migrate Your
                On-Premises Applications to AWS.
              </p>

              <Link to="/service-migrationAWS" className="learn-more-btn">
                <Icon.PlusCircle /> Learn More
              </Link>
            </div>
          </div>

          <div className="col-lg-3 col-sm-6 col-md-6">
            <div className="single-solutions-box">
              <div className="icon">
                <img src={Icon6} alt="Icon" />
              </div>
              <h3>
                <Link to="/service-web-design">Web Design</Link>
              </h3>
              <p>
                Professional web design & development in Arlington Heights —
                tailored, responsive, and impactful websites.
              </p>

              <Link to="/service-web-design" className="learn-more-btn">
                <Icon.PlusCircle /> Learn More
              </Link>
            </div>
          </div>

          <div className="col-lg-3 col-sm-6 col-md-6">
            <div className="single-solutions-box">
              <div className="icon">
                <img src={Icon7} alt="Icon" />
              </div>
              <h3>
                <Link to="/service-managed-itservice">Managed IT Services</Link>
              </h3>
              <p>
                Tech-Savvy Solutions for Smooth, Scalable, and Efficient
                Business Operations with Modern IT.
              </p>

              <Link to="/service-managed-itservice" className="learn-more-btn">
                <Icon.PlusCircle /> Learn More
              </Link>
            </div>
          </div>

          <div className="col-lg-3 col-sm-6 col-md-6">
            <div className="single-solutions-box">
              <div className="icon">
                <img src={Icon5} alt="Icon" />
              </div>
              <h3>
                <Link to="/service-mainframe-modernization">
                  {" "}
                  Mainframe Modernization
                </Link>
              </h3>
              <p>
                Modernize and migrate your mainframe applications specifically
                on Amazon Web Services (AWS).
              </p>

              <Link
                to="/service-mainframe-modernization"
                className="learn-more-btn"
              >
                <Icon.PlusCircle /> Learn More
              </Link>
            </div>
          </div>

          <div className="col-lg-3 col-sm-6 col-md-6">
            <div className="single-solutions-box">
              <div className="icon">
                <img src={Icon4} alt="Icon" />
              </div>
              <h3>
                <Link to="/service-seoservices">SEO Services</Link>
              </h3>
              <p>
                Result-Driven SEO Services to Boost Rankings, Drive Traffic, and
                Maximize Conversions.
              </p>

              <Link to="/service-seoservices" className="learn-more-btn">
                <Icon.PlusCircle /> Learn More
              </Link>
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
      <div className="shape6 rotateme">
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

export const Head = () => <Seo title="Services" />;

export default ServicesPage3;
