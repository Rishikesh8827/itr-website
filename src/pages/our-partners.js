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

import partner1 from "../images/our-partner-img/1.1.png";
import partner2 from "../images/our-partner-img/2.1.jpg";
import partner3 from "../images/our-partner-img/3.1.jpg";
import partner4 from "../images/our-partner-img/4.1.jpg";
import partner5 from "../images/our-partner-img/5.1.png";
import ServicesDetails2 from "../images/services-details-image/services-details2.png";
import TraceablePointer from "../components/ITStartup/TraceablePointer"

const OurPartnerPage = () => (
  <Layout>
    <Navbar />

    <TraceablePointer />

    <PageBanner pageTitle="Our Partners" />

    <div className="services-details-area ptb-80">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6 services-details">
            <div className="services-details-desc">
              <h3>AWS Partner Network</h3>
              <p>
                As part of the AWS Partner Network (APN), we stand alongside one of the world’s most powerful cloud computing ecosystems. This partnership provides us with access to AWS’s unmatched global infrastructure, advanced cloud-native technologies, and a wide range of tools to build secure, scalable, and cost-efficient solutions. By collaborating with AWS, we enable businesses to modernize their IT environments, leverage cutting-edge innovations like AI/ML and IoT, and stay competitive in the digital-first world. Our clients gain the assurance that their cloud solutions are built on a foundation of reliability, performance, and future readiness.
              </p>
            </div>
          </div>

          <div className="col-lg-6 services-details-image">
            <img
              src={partner1}
              className="animate__animated animate__fadeInUp"
              alt="Services"
              
            />
          </div>
        </div>

        <div className="separate"></div>

        <div className="row align-items-center">
          <div className="col-lg-6 services-details-image">
            <img
              src={partner2}
              className="animate__animated animate__fadeInUp"
              alt="Services"
            />
          </div>

          <div className="col-lg-6 services-details">
            <div className="services-details-desc">
              <h3>USA Government Contracting</h3>
              <p>
                Our collaboration with USA Government Contracting demonstrates our commitment to delivering solutions that meet the highest standards of compliance, security, and accountability. Partnering in this space allows us to contribute directly to mission-driven projects that support federal and state government agencies. This relationship not only strengthens our ability to participate in large-scale, impactful initiatives but also underscores our dedication to maintaining transparency and excellence in every engagement. With this partnership, clients can trust that we bring both technical expertise and proven integrity to critical government programs.
              </p>
            </div>
          </div>
        </div>

        <div className="separate"></div>

        <div className="row align-items-center">
          <div className="col-lg-6 services-details">
            <div className="services-details-desc">
              <h3>Zoho Partner</h3>
              <p>
                As an official Zoho Partner, we deliver the power of Zoho’s comprehensive suite of cloud-based business applications directly to our clients. From customer relationship management (CRM) and finance to HR, marketing, and operations, Zoho offers an all-in-one platform designed to unify business processes. Our partnership enables us to customize and integrate these tools to fit the unique needs of each organization, creating seamless workflows that boost productivity, efficiency, and collaboration. With Zoho, businesses not only save time and costs but also gain a scalable foundation for sustainable growth.
              </p>
            </div>
          </div>

          <div className="col-lg-6 services-details-image">
            <img
              src={partner3}
              className="animate__animated animate__fadeInUp"
              alt="Services"
            />
          </div>
        </div>

        <div className="separate"></div>

        <div className="row align-items-center">
          <div className="col-lg-6 services-details-image">
            <img
              src={partner4}
              className="animate__animated animate__fadeInUp"
              alt="Services"
            />
          </div>

          <div className="col-lg-6 services-details">
            <div className="services-details-desc">
              <h3>Workato Partner</h3>
              <p>
                We are proud to be a trusted Workato Partner, joining hands with the global leader in enterprise automation. Workato’s integration and automation platform empowers organizations to connect applications, data, and teams without the complexity of traditional coding-heavy solutions. By leveraging this partnership, we deliver automation strategies that help businesses streamline workflows, reduce operational inefficiencies, and accelerate digital transformation. Our collaboration with Workato means that clients benefit from faster time-to-value, scalable solutions, and the ability to innovate continuously in a rapidly changing business landscape.
              </p>
            </div>
          </div>
        </div>

        <div className="separate"></div>

        <div className="row align-items-center">
          <div className="col-lg-6 services-details">
            <div className="services-details-desc">
              <h3>IBM</h3>
              <p>
               By partnering with IBM, a pioneer and global leader in enterprise technology, we gain access to an ecosystem rich in AI, hybrid cloud, security, and analytics solutions. IBM’s decades-long reputation for innovation and reliability enables us to deliver enterprise-grade solutions that drive digital transformation. This partnership empowers us to help organizations reimagine how they use technology — from optimizing business operations and enhancing customer experiences to building resilient, future-ready systems. Together with IBM, we provide clients with the confidence that their solutions are backed by world-class technology and industry expertise.
              </p>
            </div>
          </div>

          <div className="col-lg-6 services-details-image">
            <img
              src={partner5}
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
                Our partnerships are built on trust, innovation, and shared expertise. By collaborating with global technology leaders, we deliver solutions that combine reliability, scalability, and efficiency. These alliances empower us to provide businesses with advanced tools, streamlined operations, and future-ready digital strategies.
              </p>

              <div className="services-details-accordion">
                <Accordion allowZeroExpanded preExpanded={["a"]}>
                  <AccordionItem uuid="a">
                    <AccordionItemHeading>
                      <AccordionItemButton>
                        <span>What benefits do clients gain from partnering with us?</span>
                      </AccordionItemButton>
                    </AccordionItemHeading>
                    <AccordionItemPanel>
                      <p>
                        Our clients gain access to trusted technologies, exclusive resources, and collaborative opportunities that help them scale faster, optimize operations, and reduce costs
                      </p>
                    </AccordionItemPanel>
                  </AccordionItem>

                  <AccordionItem uuid="b">
                    <AccordionItemHeading>
                      <AccordionItemButton>
                        <span>How do partnerships ensure security and compliance?</span>
                      </AccordionItemButton>
                    </AccordionItemHeading>
                    <AccordionItemPanel>
                      <p>
                        All our partners, including AWS, IBM, and Zoho, adhere to the highest global standards of security, compliance, and data protection — ensuring safe and reliable solutions for clients.
                      </p>
                    </AccordionItemPanel>
                  </AccordionItem>

                  <AccordionItem uuid="c">
                    <AccordionItemHeading>
                      <AccordionItemButton>
                        <span>
                          Do partnerships provide custom solutions for businesses?
                        </span>
                      </AccordionItemButton>
                    </AccordionItemHeading>
                    <AccordionItemPanel>
                      <p>
                        Yes, every partnership empowers us to deliver tailored solutions — from cloud infrastructure to automation platforms — ensuring that businesses receive technology aligned with their unique needs.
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

export const Head = () => <Seo title="Our Partner" />;

export default OurPartnerPage;
