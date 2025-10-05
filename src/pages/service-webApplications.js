import React from "react";
import Layout from "../components/_App/layout";
import Seo from "../components/_App/seo";
import Navbar from "../components/_App/Navbar";
import Footer from "../components/_App/Footer";
import PageBanner from "../components/Common/PageBanner";
import {
  Accordion,
  AccordionItem,
  AccordionItemHeading,
  AccordionItemPanel,
  AccordionItemButton,
} from "react-accessible-accordion";
import TraceablePointer from "../components/ITStartup/TraceablePointer";

import ServicesDetails1 from "../images/services-details-image/services-details1.png";
import ServicesDetails2 from "../images/services-details-image/services-details2.png";

const WebApplications = () => (
  <Layout>
    <Navbar />
    <TraceablePointer />
    <PageBanner pageTitle="Web Application" />

    <div className="services-details-area ptb-40">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6 services-details">
            <div className="services-details-desc">
              <h3>Web Application</h3>
              <p>
                ITR Consulting delivers professional web application design and
                development services in Arlington Heights. Our skilled team
                creates innovative, scalable, and user-friendly web applications
                that help businesses streamline operations and engage their
                audiences more effectively.
              </p>

              <p>
                We combine custom web apps, responsive website design, and
                modern development practices to deliver solutions that are fast,
                secure, and aligned with your goals. From strategy and design to
                deployment and ongoing support, we ensure your digital presence
                makes a lasting impact.
              </p>
            </div>
          </div>

          <div className="col-lg-6 services-details-image">
            <img
              src={ServicesDetails1}
              className="animate__animated animate__fadeInUp"
              alt="Services"
            />
          </div>
        </div>

        <div className="separate"></div>

        <div className="row align-items-center">
          <div className="col-lg-6 services-details-image">
            <img
              src={ServicesDetails2}
              className="animate__animated animate__fadeInUp"
              alt="Services"
            />
          </div>

          <div className="col-lg-6 services-details">
            <div className="services-details-desc">
              <p>
                A well-designed web application or website enhances your digital
                presence and supports business growth. ITR Consulting helps
                Arlington Heights businesses harness the power of web
                applications to improve operations, engage audiences, and to
                stay competitive in a digital-first world.
              </p>

              <div className="services-details-accordion">
                <Accordion allowZeroExpanded preExpanded={["a"]}>
                  <AccordionItem uuid="a">
                    <AccordionItemHeading>
                      <AccordionItemButton>
                        <span>Do you only build custom web applications?</span>
                      </AccordionItemButton>
                    </AccordionItemHeading>
                    <AccordionItemPanel>
                      <p>
                        Yes, all our solutions are tailored to your business
                        goals—whether it's a web app, website redesign, or
                        complete development.
                      </p>
                    </AccordionItemPanel>
                  </AccordionItem>

                  <AccordionItem uuid="b">
                    <AccordionItemHeading>
                      <AccordionItemButton>
                        <span>Will my website be mobile-friendly?</span>
                      </AccordionItemButton>
                    </AccordionItemHeading>
                    <AccordionItemPanel>
                      <p>
                        Absolutely. All websites and applications we develop are
                        fully responsive and optimized for mobile devices.
                      </p>
                    </AccordionItemPanel>
                  </AccordionItem>

                  <AccordionItem uuid="c">
                    <AccordionItemHeading>
                      <AccordionItemButton>
                        <span>Do you provide hosting and maintenance?</span>
                      </AccordionItemButton>
                    </AccordionItemHeading>
                    <AccordionItemPanel>
                      <p>
                        Yes, we offer deployment, hosting, and ongoing
                        maintenance to keep your web application running
                        smoothly.
                      </p>
                    </AccordionItemPanel>
                  </AccordionItem>
                </Accordion>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <Footer />
  </Layout>
);

export const Head = () => <Seo title="Web Application" />;

export default WebApplications;
