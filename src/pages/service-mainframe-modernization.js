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

const ServiceModernization = () => (
  <Layout>
    <Navbar />
    <TraceablePointer />
    <PageBanner pageTitle="Mainframe Modernization" />

    <div className="services-details-area ptb-40">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6 services-details">
            <div className="services-details-desc">
              <h3>Mainframe Modernization</h3>
              <p>
                ITR Consulting helps Arlington Heights businesses modernize
                legacy mainframe applications and migrate them to the AWS cloud.
                Our team of certified experts ensures a smooth, secure, and
                efficient transition, enabling your business to leverage cloud
                scalability, reliability, and cost savings.
              </p>

              <p>
                We combine deep industry knowledge with best practices in cloud
                migration to transform outdated systems into modern,
                cloud-native solutions. Our approach reduces operational
                complexity, improves agility, and positions your business for
                long-term success in a rapidly evolving digital landscape.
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
                From assessment and planning to migration and post-migration
                optimization, we follow a structured methodology that ensures
                minimal disruption, maximum efficiency, and long-term
                reliability for your AWS-powered applications.
              </p>

              <div className="services-details-accordion">
                <Accordion allowZeroExpanded preExpanded={["a"]}>
                  <AccordionItem uuid="a">
                    <AccordionItemHeading>
                      <AccordionItemButton>
                        <span>Will my data be safe during migration?</span>
                      </AccordionItemButton>
                    </AccordionItemHeading>
                    <AccordionItemPanel>
                      <p>
                        Yes, we implement robust security measures, encryption,
                        and rigorous testing to ensure complete data protection
                        throughout the migration process.
                      </p>
                    </AccordionItemPanel>
                  </AccordionItem>

                  <AccordionItem uuid="b">
                    <AccordionItemHeading>
                      <AccordionItemButton>
                        <span>How long does mainframe modernization take?</span>
                      </AccordionItemButton>
                    </AccordionItemHeading>
                    <AccordionItemPanel>
                      <p>
                        The timeline depends on the complexity and size of your
                        systems, but our structured approach ensures minimal
                        downtime and disruption.
                      </p>
                    </AccordionItemPanel>
                  </AccordionItem>

                  <AccordionItem uuid="c">
                    <AccordionItemHeading>
                      <AccordionItemButton>
                        <span>Do you provide post-migration support?</span>
                      </AccordionItemButton>
                    </AccordionItemHeading>
                    <AccordionItemPanel>
                      <p>
                        Absolutely. We offer ongoing monitoring, maintenance,
                        and optimization to ensure your modernized applications
                        run efficiently on AWS.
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

export const Head = () => <Seo title="Mainframe Modernization" />;

export default ServiceModernization;
