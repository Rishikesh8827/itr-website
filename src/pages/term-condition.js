import React from "react"
import Layout from "../components/_App/layout"
import Seo from "../components/_App/seo"
import Navbar from "../components/_App/Navbar"
import Footer from "../components/_App/Footer"
import PageBanner from "../components/Common/PageBanner"
import TraceablePointer from "../components/ITStartup/TraceablePointer"


const TermsConditionsPage = () => (
  <Layout>
    <Navbar />
    <TraceablePointer />
    <PageBanner pageTitle="Terms & Conditions" />

    <div className="project-details-area pb-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-12 col-md-12">
            <div className="project-details-desc">
              <p><strong>Effective Date:</strong> 07-06-2023</p>

              <p>
                Please read these Terms and Conditions carefully before using our website,
                ITRTechSystems.com, or engaging in any business or services with ITR Consulting,
                an IT services providing company. By accessing our website or utilizing our
                services, you agree to be bound by these Terms and Conditions.
              </p>

              <h3>1. Use of Website and Services</h3>
              <p>
                You agree to use our website and services in compliance with applicable laws and
                regulations. You are solely responsible for any content you post, transmit, or
                otherwise make available on our website.
              </p>

              <h3>2. Intellectual Property</h3>
              <p>
                All intellectual property rights, including but not limited to trademarks, logos,
                service marks, and copyrights, related to our website, services, and content are
                owned by ITR Consulting or our licensors. You are prohibited from using,
                reproducing, or distributing any of our intellectual property without prior
                written consent.
              </p>

              <h3>3. Third-Party Websites</h3>
              <p>
                Our website may contain links to third-party websites for your convenience. We do
                not endorse or assume any responsibility for the content, privacy practices, or
                accuracy of these external sites. You access third-party websites at your own risk.
              </p>

              <h3>4. Limitation of Liability</h3>
              <p>
                ITR Consulting shall not be liable for any direct, indirect, incidental,
                consequential, or special damages arising out of or in any way connected with the
                use of our website, services, or content, even if we have been advised of the
                possibility of such damages.
              </p>

              <h3>5. Indemnification</h3>
              <p>
                You agree to indemnify and hold ITR Consulting, its officers, directors, employees,
                and affiliates harmless from any claims, losses, damages, liabilities, costs, and
                expenses, including reasonable attorney’s fees, arising out of your use of our
                website, services, or violation of these Terms and Conditions.
              </p>

              <h3>6. Governing Law and Jurisdiction</h3>
              <p>
                These Terms and Conditions shall be governed by and construed in accordance with
                the laws of the state of Illinois, United States. Any legal action or proceeding
                arising out of or relating to these Terms and Conditions shall be exclusively
                brought in the courts located in Illinois.
              </p>

              <h3>7. Changes to the Terms and Conditions</h3>
              <p>
                We reserve the right to modify or update these Terms and Conditions at any time
                without prior notice. It is your responsibility to review these Terms and
                Conditions periodically for any changes. Continued use of our website or services
                after any modifications constitutes your acceptance of the revised Terms and
                Conditions.
              </p>

              <h3>8. Contact Us</h3>
              <p>
                If you have any questions, concerns, or requests regarding these Terms and
                Conditions, please contact us at {" "}
                <a href="mailto:info@3.141.31.47"> info@3.141.31.47</a>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <Footer />
  </Layout>
)

export const Head = () => <Seo title="Terms & Conditions" />

export default TermsConditionsPage
