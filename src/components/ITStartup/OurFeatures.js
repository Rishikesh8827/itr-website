import React from "react"
import { Link } from "gatsby"
import * as Icon from "react-feather"

const OurFeatures = () => {
  return (
    <>
      <div className="features-area pt-80 pb-50 bg-f7fafd">
        <div className="container">
          <div className="section-title">
            <h2>Our Features</h2>
            <div className="bar"></div>
            <p>
              Explore our features built to ensure reliability, innovation, and performance, helping businesses achieve long-term success.
            </p>
          </div>

          <div className="row justify-content-center">
            <div
              className="col-lg-6 col-md-6"
              data-aos="fade-up"
              data-aos-delay="100"
              data-aos-duration="1200"
              data-aos-once="false"
            >
              <div className="single-features">
                <div className="icon">
                  <Icon.Settings />
                </div>
                <h3>
                  <Link to="/feature-details">Experienced Team</Link>
                </h3>
                <p>
                  Our team brings proven expertise, delivering innovative and reliable IT solutions tailored to business needs across diverse industries.
                </p>
              </div>
            </div>

            <div
              className="col-lg-6 col-md-6"
              data-aos="fade-up"
              data-aos-delay="200"
              data-aos-duration="1200"
              data-aos-once="false"
            >
              <div className="single-features">
                <div className="icon">
                  <Icon.Mail />
                </div>
                <h3>
                  <Link to="/feature-details">End-to-End Solutions</Link>
                </h3>
                <p>
                  We provide consulting, development, deployment, and support, delivering complete technology solutions that drive sustainable business growth.
                </p>
              </div>
            </div>

            <div
              className="col-lg-6 col-md-6"
              data-aos="fade-up"
              data-aos-delay="300"
              data-aos-duration="1200"
              data-aos-once="false"
            >
              <div className="single-features">
                <div className="icon bg-c679e3">
                  <Icon.Grid />
                </div>
                <h3>
                  <Link to="/feature-details">Scalable & Secure Systems</Link>
                </h3>
                <p>
                  We build future-ready solutions with enterprise-grade security, ensuring seamless scalability and reliable business performance.
                </p>
              </div>
            </div>

            <div
              className="col-lg-6 col-md-6"
              data-aos="fade-up"
              data-aos-delay="400"
              data-aos-duration="1200"
              data-aos-once="false"
            >
              <div className="single-features">
                <div className="icon bg-c679e3">
                  <Icon.Info />
                </div>
                <h3>
                  <Link to="/feature-details">Modern Tech Stack</Link>
                </h3>
                <p>
                  Using the latest technologies like AI, Cloud, and Blockchain, we create innovative solutions tailored to evolving business needs.
                </p>
              </div>
            </div>

            <div
              className="col-lg-6 col-md-6"
              data-aos="fade-up"
              data-aos-delay="500"
              data-aos-duration="1200"
              data-aos-once="false"
            >
              <div className="single-features">
                <div className="icon bg-eb6b3d">
                  <Icon.Box />
                </div>
                <h3>
                  <Link to="/feature-details">Flexible Engagement</Link>
                </h3>
                <p>
                  Our flexible models include fixed price, time & material, or dedicated teams, giving clients control, clarity, and transparency.
                </p>
              </div>
            </div>

            <div
              className="col-lg-6 col-md-6"
              data-aos="fade-up"
              data-aos-delay="600"
              data-aos-duration="1200"
              data-aos-once="false"
            >
              <div className="single-features">
                <div className="icon bg-eb6b3d">
                  <Icon.Bell />
                </div>
                <h3>
                  <Link to="/feature-details">Global Clientele</Link>
                </h3>
                <p>
                  Trusted by organizations across USA, Europe, and Asia, we deliver world-class IT solutions with measurable business impact.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default OurFeatures
