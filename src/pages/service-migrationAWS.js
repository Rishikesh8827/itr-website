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

const ServiceMigration = () => (
  <Layout>
    <Navbar />
    <TraceablePointer />

    <PageBanner pageTitle="Services Migration AWS" />

    <div className="services-details-area ptb-40">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6 services-details">
            <div className="services-details-desc">
              <h3>Migration to AWS</h3>
              <p>
                ITR Consulting helps Arlington Heights businesses unlock the
                full potential of AWS by providing expert cloud storage and
                migration services. Our team ensures a smooth transition with
                minimal downtime, improved security, and optimized performance,
                enabling your business to operate more efficiently in the cloud.
              </p>

              <p>
                Migrating to AWS isn’t just moving data—it’s transforming your
                IT infrastructure. We offer end-to-end guidance, seamless
                integration, enhanced security, and scalable solutions that
                evolve with your business. From assessment and planning to
                migration and post-migration optimization, we ensure your cloud
                environment supports both current needs and future growth.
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
                We follow a four-phase approach: assessment & strategy, planning
                & design, migration & testing, and deployment & optimization.
                This structured methodology ensures minimal disruption, maximum
                efficiency, and reliable performance for your AWS-powered
                applications and data.
              </p>

              <div className="services-details-accordion">
                <Accordion allowZeroExpanded preExpanded={["a"]}>
                  <AccordionItem uuid="a">
                    <AccordionItemHeading>
                      <AccordionItemButton>
                        <span>What is AWS and why should I use it?</span>
                      </AccordionItemButton>
                    </AccordionItemHeading>
                    <AccordionItemPanel>
                      <p>
                        AWS (Amazon Web Services) is a flexible, secure cloud
                        platform offering computing power, storage, databases,
                        and more. It allows businesses to scale resources
                        dynamically and reduce infrastructure costs.
                      </p>
                    </AccordionItemPanel>
                  </AccordionItem>

                  <AccordionItem uuid="b">
                    <AccordionItemHeading>
                      <AccordionItemButton>
                        <span>Will my migration cause downtime?</span>
                      </AccordionItemButton>
                    </AccordionItemHeading>
                    <AccordionItemPanel>
                      <p>
                        No, our migration process is carefully managed to
                        minimize downtime and ensure business continuity
                        throughout the transition.
                      </p>
                    </AccordionItemPanel>
                  </AccordionItem>

                  <AccordionItem uuid="c">
                    <AccordionItemHeading>
                      <AccordionItemButton>
                        <span>
                          How do you ensure data security during migration?
                        </span>
                      </AccordionItemButton>
                    </AccordionItemHeading>
                    <AccordionItemPanel>
                      <p>
                        We implement robust security measures, including
                        encryption and secure access controls, to protect your
                        data before, during, and after migration.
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

export const Head = () => <Seo title="Migration to AWS" />;

export default ServiceMigration;
