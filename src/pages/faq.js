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

const FAQPage = () => (
  <Layout>
    <Navbar />

    <PageBanner pageTitle="FAQ" />

    <div className="faq-area ptb-80">
      <div className="container">
        <div className="faq-accordion">
          <Accordion allowZeroExpanded preExpanded={["a"]}>
            <AccordionItem uuid="a">
              <AccordionItemHeading>
                <AccordionItemButton>
                  <span>What industries does ITR Consulting serve?</span>
                </AccordionItemButton>
              </AccordionItemHeading>
              <AccordionItemPanel>
                <p>
                  We provide IT solutions for a wide range of industries
                  including financial services, insurance, healthcare,
                  manufacturing, retail, and transportation. Each solution is
                  tailored to industry-specific compliance requirements,
                  workflows, and operational challenges.
                </p>
              </AccordionItemPanel>
            </AccordionItem>

            <AccordionItem uuid="b">
              <AccordionItemHeading>
                <AccordionItemButton>
                  <span>How do your managed IT services work?</span>
                </AccordionItemButton>
              </AccordionItemHeading>
              <AccordionItemPanel>
                <p>
                  Our managed IT services cover end-to-end monitoring, proactive
                  maintenance, security updates, and 24/7 support. This means we
                  keep your systems running smoothly, minimize downtime, and
                  address issues before they disrupt your operations—all at a
                  predictable monthly cost.
                </p>
              </AccordionItemPanel>
            </AccordionItem>

            <AccordionItem uuid="c">
              <AccordionItemHeading>
                <AccordionItemButton>
                  <span>
                    Do you build custom software or only work with existing
                    systems?
                  </span>
                </AccordionItemButton>
              </AccordionItemHeading>
              <AccordionItemPanel>
                <p>
                  We do both. Our team develops custom software tailored to your
                  unique business workflows and also integrates with existing
                  platforms like QuickBooks, ERP systems, EHR solutions, and POS
                  systems. This ensures a seamless fit with your operations.
                </p>
              </AccordionItemPanel>
            </AccordionItem>

            <AccordionItem uuid="d">
              <AccordionItemHeading>
                <AccordionItemButton>
                  <span>
                    How does ITR Consulting handle data security and compliance?
                  </span>
                </AccordionItemButton>
              </AccordionItemHeading>
              <AccordionItemPanel>
                <p>
                  Data security is a top priority. We implement advanced
                  cybersecurity protocols such as encryption, firewalls,
                  intrusion detection, and regular audits. We also align our
                  solutions with industry regulations like HIPAA, PCI DSS, SOC
                  2, and GDPR to keep your data safe and your business
                  compliant.
                </p>
              </AccordionItemPanel>
            </AccordionItem>

            <AccordionItem uuid="e">
              <AccordionItemHeading>
                <AccordionItemButton>
                  <span>Can you help us migrate to the cloud?</span>
                </AccordionItemButton>
              </AccordionItemHeading>
              <AccordionItemPanel>
                <p>
                  Yes. We specialize in secure cloud migration for platforms
                  like AWS, Microsoft Azure, and Google Cloud. Our process
                  includes assessment, planning, migration, and post-launch
                  optimization to ensure minimal disruption and maximum
                  scalability.
                </p>
              </AccordionItemPanel>
            </AccordionItem>

            <AccordionItem uuid="f">
              <AccordionItemHeading>
                <AccordionItemButton>
                  <span>
                    Why should we choose ITR Consulting over other IT providers?
                  </span>
                </AccordionItemButton>
              </AccordionItemHeading>
              <AccordionItemPanel>
                <p>
                  Unlike generic IT vendors, we combine technical expertise with
                  deep industry knowledge. Our solutions are built to solve real
                  business challenges—improving efficiency, reducing costs, and
                  supporting growth. With ITR Consulting, you gain a long-term
                  partner focused on your success.
                </p>
              </AccordionItemPanel>
            </AccordionItem>
          </Accordion>
        </div>

        <div className="faq-contact">
          <h3>Ask Your Question</h3>
          <form>
            <div className="row">
              <div className="col-lg-6 col-md-6">
                <div className="form-group">
                  <input
                    type="text"
                    placeholder="Name"
                    className="form-control"
                  />
                </div>
              </div>

              <div className="col-lg-6 col-md-6">
                <div className="form-group">
                  <input
                    type="email"
                    placeholder="Email"
                    className="form-control"
                  />
                </div>
              </div>

              <div className="col-lg-12 col-md-12">
                <div className="form-group">
                  <input
                    type="text"
                    placeholder="Subject"
                    className="form-control"
                  />
                </div>
              </div>

              <div className="col-lg-12 col-md-12">
                <div className="form-group">
                  <textarea
                    name="message"
                    cols="30"
                    rows="6"
                    placeholder="Message"
                    className="form-control"
                  ></textarea>
                </div>
              </div>

              <div className="col-lg-12 col-md-12">
                <button className="btn btn-primary" type="submit">
                  Submit Now!
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>

    <Footer />
  </Layout>
);

export const Head = () => <Seo title="Contact" />;

export default FAQPage;
