import React from "react";
import Layout from "../components/_App/layout";
import Seo from "../components/_App/seo";
import Navbar from "../components/_App/Navbar";
import Team from "../components/Common/Team";
import FunFactsArea from "../components/Common/FunFactsArea";
import Footer from "../components/_App/Footer";
import PageBanner from "../components/Common/PageBanner";
import FeedbackStyleThree from "../components/Common/FeedbackStyleThree";
import Partner from "../components/MachineLearning/Partner";
import TraceablePointer from "../components/ITStartup/TraceablePointer";
import TopOrganizations from "../components/ITStartup/TopOrganization";
import OurPartners from "../components/ITStartup/OurPartner";

import AboutImg from "../images/agency-image/agency-about-img.jpg";

// Shape Images
import Shape2 from "../images/shape2.svg";
import Shape3 from "../images/shape3.svg";
import Shape4 from "../images/shape4.svg";
const AboutUsPage3 = () => (
  <Layout>
    <Navbar />
    <TraceablePointer />
    {/* <PageBanner pageTitle="About Us" /> */}

    <div className="agency-about-area ptb-80">
      <div className="container-fluid">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 col-md-6">
              <div className="agency-about-img">
                <img src={AboutImg} alt="About" />
              </div>
            </div>

            <div className="col-lg-6 col-md-6">
              <div className="agency-about-content">
                <span className="sub-title">About Us</span>
                <h2>About ITR IT Solutions – Arlington Heights</h2>
                <div className="bar"></div>
                <p>
                  Since 2010, ITR Consulting has delivered trusted and
                  innovative IT solutions to businesses of all sizes. With over
                  a decade of experience, we lead with a strong commitment to
                  excellence, innovation, and customer-first service, providing
                  technology that empowers growth, security, and long-term
                  success.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="about-inner-area">
          <div className="row justify-content-center">
            <div className="col-lg-4 col-md-6 col-sm-6">
              <div className="about-text">
                <h3>Our Mission & Vision</h3>
                <p>
                  At ITR, we harness technology to build smarter, connected, and
                  future-ready businesses. Our vision is to drive innovation and
                  resilience, empowering organizations to thrive confidently in
                  the digital era.
                </p>
              </div>
            </div>

            <div className="col-lg-4 col-md-6 col-sm-6">
              <div className="about-text">
                <h3>Our Values</h3>
                <p>
                  At ITR Consulting, we value integrity, transparency, and a
                  client-first approach. We build lasting partnerships based on
                  trust, delivering IT solutions that drive real value for
                  businesses locally and nationwide.
                </p>
              </div>
            </div>

            <div className="col-lg-4 col-md-6 col-sm-6">
              <div className="about-text">
                <h3>Why Choose Us?</h3>
                <p>
                  At ITR Consulting, we’re more than an IT provider—we’re your
                  trusted partner. We deliver tailored solutions that drive
                  growth, efficiency, and lasting impact. With expertise,
                  innovation, and client-focused service, we help organizations
                  modernize, adapt, and succeed.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Shape Images */}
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

    {/* <Team /> */}

    <FeedbackStyleThree />

    <FunFactsArea />

    <TopOrganizations />

    <Footer />
  </Layout>
);

export const Head = () => <Seo title="About Us" />;

export default AboutUsPage3;
