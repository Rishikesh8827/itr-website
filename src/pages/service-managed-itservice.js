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

const ServiceItService = () => (
  <Layout>
    <Navbar />
    <TraceablePointer />

    <PageBanner pageTitle="Managed IT Services" />

    <div className="services-details-area ptb-40">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6 services-details">
            <div className="services-details-desc">
              <h3>Managed IT Services</h3>
              <p>
                ITR Consulting provides comprehensive managed IT services in
                Arlington Heights tailored to your business needs. Our team
                ensures your technology infrastructure runs securely,
                efficiently, and reliably, allowing you to focus on core
                business operations.
              </p>

              <p>
                From proactive monitoring and network management to advanced
                cybersecurity and full-scale IT support, we deliver end-to-end
                solutions that scale with your business. Our approach combines
                industry expertise, cutting-edge technology, and continuous
                support to optimize performance, reduce downtime, and drive
                growth.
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
                We follow a structured methodology: requirement analysis,
                strategic planning, implementation & monitoring, and ongoing
                maintenance. This ensures your IT environment is secure,
                efficient, and aligned with your business goals.
              </p>

              <div className="services-details-accordion">
                <Accordion allowZeroExpanded preExpanded={["a"]}>
                  <AccordionItem uuid="a">
                    <AccordionItemHeading>
                      <AccordionItemButton>
                        <span>
                          What services are included in managed IT support?
                        </span>
                      </AccordionItemButton>
                    </AccordionItemHeading>
                    <AccordionItemPanel>
                      <p>
                        Our services include proactive monitoring, network
                        management, cybersecurity, system design, deployment,
                        and ongoing IT support tailored to your business.
                      </p>
                    </AccordionItemPanel>
                  </AccordionItem>

                  <AccordionItem uuid="b">
                    <AccordionItemHeading>
                      <AccordionItemButton>
                        <span>
                          Can your IT solutions scale as my business grows?
                        </span>
                      </AccordionItemButton>
                    </AccordionItemHeading>
                    <AccordionItemPanel>
                      <p>
                        Absolutely. Our managed IT services are designed to
                        evolve with your business, providing flexibility and
                        long-term value.
                      </p>
                    </AccordionItemPanel>
                  </AccordionItem>

                  <AccordionItem uuid="c">
                    <AccordionItemHeading>
                      <AccordionItemButton>
                        <span>How do you ensure data security?</span>
                      </AccordionItemButton>
                    </AccordionItemHeading>
                    <AccordionItemPanel>
                      <p>
                        We implement advanced cybersecurity measures, regular
                        updates, and continuous monitoring to safeguard your
                        critical business data.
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

export const Head = () => <Seo title="Managed IT Services" />;

export default ServiceItService;
