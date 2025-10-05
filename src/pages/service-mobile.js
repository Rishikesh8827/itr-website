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

const ServiceSoftware = () => (
  <Layout>
    <Navbar />
    <TraceablePointer />
    <PageBanner pageTitle="Mobile Application" />

    <div className="services-details-area ptb-40">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6 services-details">
            <div className="services-details-desc">
              <h3>Mobile Application</h3>
              <p>
                ITR Consulting helps businesses in Arlington Heights bring their
                app ideas to life with functional, user-friendly, and scalable
                mobile applications. Our expert team specializes in creating
                cross-platform apps that perform seamlessly on both iOS and
                Android, ensuring optimal performance, security, and a great
                user experience.
              </p>

              <p>
                From strategy and design to development, testing, and ongoing
                maintenance, we provide complete end-to-end solutions. With
                cloud integration, intuitive UI/UX design, and scalable
                architecture, our mobile apps are built to support your business
                goals and grow with your needs—keeping you ahead in today’s
                competitive digital landscape.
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
                Partner with ITR Consulting to bring your vision to life with
                mobile application development services that empower your
                business.
              </p>

              <div className="services-details-accordion">
                <Accordion allowZeroExpanded preExpanded={["a"]}>
                  <AccordionItem uuid="a">
                    <AccordionItemHeading>
                      <AccordionItemButton>
                        <span>
                          Can you build apps for both iOS and Android?
                        </span>
                      </AccordionItemButton>
                    </AccordionItemHeading>
                    <AccordionItemPanel>
                      <p>
                        Yes, we specialize in cross-platform development,
                        ensuring your app works seamlessly on both iOS and
                        Android devices.
                      </p>
                    </AccordionItemPanel>
                  </AccordionItem>

                  <AccordionItem uuid="b">
                    <AccordionItemHeading>
                      <AccordionItemButton>
                        <span>
                          Will my app be scalable if my business grows?
                        </span>
                      </AccordionItemButton>
                    </AccordionItemHeading>
                    <AccordionItemPanel>
                      <p>
                        Absolutely. Our mobile apps are designed with scalable
                        architecture so they can handle increased users, data,
                        and new features as your business expands.
                      </p>
                    </AccordionItemPanel>
                  </AccordionItem>

                  <AccordionItem uuid="c">
                    <AccordionItemHeading>
                      <AccordionItemButton>
                        <span>
                          Do you integrate cloud services with mobile apps?
                        </span>
                      </AccordionItemButton>
                    </AccordionItemHeading>
                    <AccordionItemPanel>
                      <p>
                        Yes, we provide secure cloud integration for efficient
                        data management, backups, and real-time access to
                        business information.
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

export const Head = () => <Seo title="Mobile Application" />;

export default ServiceSoftware;
