import React from "react";
import * as Icon from "react-feather";
import { Link } from "gatsby";

const Features = () => {
  return (
    <>
      <div className="boxes-area">
        <div className="container">
          <div className="row justify-content-center">
            <div
              className="col-lg-3 col-sm-6"
              data-aos="fade-up"
              data-aos-delay="100"
              data-aos-duration="1200"
              data-aos-once="false"
            >
              <div className="single-box">
                <div className="icon">
                  <Icon.Server />
                </div>

                <h3>
                  <Link to="/feature-details">Custom Software Development</Link>
                </h3>

                <p>
                  Tailored software built to match your business needs, boosting
                  efficiency, scalability, and growth.
                </p>
              </div>
            </div>

            <div
              className="col-lg-3 col-sm-6"
              data-aos="fade-up"
              data-aos-delay="200"
              data-aos-duration="1200"
              data-aos-once="false"
            >
              <div className="single-box bg-f78acb">
                <div className="icon">
                  <Icon.Code />
                </div>

                <h3>
                  <Link to="/feature-details">Web Development</Link>
                </h3>

                <p>
                  We build responsive, modern websites using advanced
                  technologies for seamless experiences and lasting impact.
                </p>
              </div>
            </div>

            <div
              className="col-lg-3 col-sm-6"
              data-aos="fade-up"
              data-aos-delay="300"
              data-aos-duration="1200"
              data-aos-once="false"
            >
              <div className="single-box bg-c679e3">
                <div className="icon">
                  <Icon.Users />
                </div>

                <h3>
                  <Link to="/feature-details">Mobile App Development</Link>
                </h3>

                <p>
                  Engaging mobile apps for iOS and Android, designed to
                  captivate users and accelerate business growth.
                </p>
              </div>
            </div>

            <div
              className="col-lg-3 col-sm-6"
              data-aos="fade-up"
              data-aos-delay="400"
              data-aos-duration="1200"
              data-aos-once="false"
            >
              <div className="single-box bg-eb6b3d">
                <div className="icon">
                  <Icon.GitBranch />
                </div>

                <h3>
                  <Link to="/feature-details">
                    Enterprise Software Solutions
                  </Link>
                </h3>

                <p>
                  Powerful enterprise systems that simplify operations, connect
                  processes, and drive digital transformation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Features;
