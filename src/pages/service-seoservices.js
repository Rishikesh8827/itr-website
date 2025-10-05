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

const ServiceSeo = () => (
  <Layout>
    <Navbar />
    <TraceablePointer />
    <PageBanner pageTitle="SEO Services " />

    <div className="services-details-area ptb-40">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6 services-details">
            <div className="services-details-desc">
              <h3>SEO Services</h3>
              <p>
                ITR Consulting provides comprehensive SEO services in Arlington
                Heights designed to improve your online presence, drive
                qualified traffic, and increase conversions. Our team combines
                industry insights, data-driven strategies, and innovative
                techniques to deliver measurable results tailored to your
                business goals.
              </p>

              <p>
                From audits and strategic planning to on-page/off-page
                optimization and performance tracking, we provide end-to-end SEO
                solutions. Our approach focuses on sustainable growth,
                leveraging analytics to refine strategies and ensure your
                business stays competitive in the ever-changing digital
                landscape.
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
                Your business deserves more than generic marketing tactics. Our
                SEO services in Arlington Heights are designed to refine your
                digital strategy, improve user engagement, and position you
                ahead of the competition in today’s rapidly changing online
                landscape.
              </p>

              <div className="services-details-accordion">
                <Accordion allowZeroExpanded preExpanded={["a"]}>
                  <AccordionItem uuid="a">
                    <AccordionItemHeading>
                      <AccordionItemButton>
                        <span>
                          How long will it take to see results from SEO?
                        </span>
                      </AccordionItemButton>
                    </AccordionItemHeading>
                    <AccordionItemPanel>
                      <p>
                        Typically, SEO results start becoming noticeable within
                        3–6 months, depending on competition and the complexity
                        of your website.
                      </p>
                    </AccordionItemPanel>
                  </AccordionItem>

                  <AccordionItem uuid="b">
                    <AccordionItemHeading>
                      <AccordionItemButton>
                        <span>
                          Can you improve both on-page and off-page SEO?
                        </span>
                      </AccordionItemButton>
                    </AccordionItemHeading>
                    <AccordionItemPanel>
                      <p>
                        Absolutely. We handle technical SEO, content
                        optimization, and link-building strategies to maximize
                        your search rankings.
                      </p>
                    </AccordionItemPanel>
                  </AccordionItem>

                  <AccordionItem uuid="c">
                    <AccordionItemHeading>
                      <AccordionItemButton>
                        <span>
                          Is your SEO strategy customized for each business?
                        </span>
                      </AccordionItemButton>
                    </AccordionItemHeading>
                    <AccordionItemPanel>
                      <p>
                        Yes, every SEO plan is tailored to your unique business
                        goals, target audience, and industry landscape.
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

export const Head = () => <Seo title="SEO Services" />;

export default ServiceSeo;
