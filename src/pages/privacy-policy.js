import React from "react"
import Layout from "../components/_App/layout"
import Seo from "../components/_App/seo"
import Navbar from "../components/_App/Navbar"
import Footer from "../components/_App/Footer"
import PageBanner from "../components/Common/PageBanner"
import TraceablePointer from "../components/ITStartup/TraceablePointer"

const PrivacyPolicyPage = () => (
  <Layout>
    <Navbar />
    <TraceablePointer />
    <PageBanner pageTitle="Privacy Policy" />

    <div className="project-details-area pb-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-12 col-md-12">
            <div className="project-details-desc">
              {/* <h3>Privacy Policy for ITRTech Systems</h3> */}
              <p><strong>Effective Date:</strong> 07-06-2023</p>

              <p>
                At ITRTech Systems, an IT services providing company, we are committed to
                protecting your privacy and ensuring the security of your personal information.
                This Privacy Policy outlines how we collect, use, disclose, and protect the
                information you provide to us when you visit our website, ITRTechSystems.com,
                or use our services. By accessing our website or utilizing our services, you
                consent to the practices described in this policy.
              </p>

              <h3>1. Information We Collect</h3>
              <h6>1.1 Personal Information</h6>
              <p>
                We may collect personal information that you voluntarily provide to us, such as
                your name, email address, phone number, and other contact details when you fill
                out forms, sign up for newsletters, request information, or engage in other
                activities on our website.
              </p>

              <h6>1.2 Non-Personal Information</h6>
              <p>
                We also gather non-personal information, such as your browser type, IP address,
                referring website, pages visited, and other anonymous data. This information is
                collected automatically when you visit our website and helps us improve our
                services.
              </p>

              <h3>2. Use of Information</h3>
              <h6>2.1 Personal Information</h6>
              <ul>
                <li><p>To communicate with you and respond to your inquiries or requests.</p></li>
                <li><p>To provide the IT services you have requested.</p></li>
                <li><p>To send you newsletters, marketing emails, or other promotional materials related to our IT services.</p></li>
                <li><p>To improve our website, services, and user experience.</p></li>
                <li><p>To protect the security and integrity of our website and services.</p></li>
                <li><p>To comply with legal obligations or enforce our terms of service.</p></li>
              </ul>

              <h6>2.2 Non-Personal Information</h6>
              <p>
                Non-personal information is used primarily for analytical and statistical
                purposes. It helps us understand how visitors interact with our website,
                diagnose technical issues, and make improvements to enhance user experience.
              </p>

              <h3>3. Cookies and Tracking Technologies</h3>
              <p>
                We may use cookies, web beacons, and other similar technologies to collect
                information about your browsing activities on our website. These technologies
                help us analyze trends, administer the site, track users’ movements, and gather
                demographic information.
              </p>
              <p>
                You can manage your cookie preferences through your browser settings. Please
                note that disabling cookies may affect the functionality and user experience
                of our website.
              </p>

              <h3>4. Disclosure of Information</h3>
              <p>
                We do not sell, trade, or rent your personal information to third parties for
                marketing purposes. However, we may share your information with trusted
                third-party service providers who assist us in providing IT services or
                operating our website. These service providers are obligated to maintain the
                confidentiality and security of your information.
              </p>
              <p>
                We may also disclose your information if required by law, in response to a
                court order or governmental request, or when we believe it is necessary to
                protect our rights, property, or safety, or that of others.
              </p>

              <h3>5. Data Security</h3>
              <p>
                We implement reasonable security measures to protect your personal information
                from unauthorized access, disclosure, alteration, or destruction. However,
                please understand that no method of transmission over the internet or electronic
                storage is 100% secure. We cannot guarantee the absolute security of your data.
              </p>

              <h3>6. External Links</h3>
              <p>
                Our website may contain links to third-party websites. We are not responsible
                for the privacy practices or content of these external sites. We encourage you
                to review the privacy policies of any websites you visit through external links.
              </p>

              <h3>7. Children’s Privacy</h3>
              <p>
                Our website and services are not intended for individuals under the age of 16.
                We do not knowingly collect personal information from children. If you believe
                that we have inadvertently collected information from a child, please contact
                us immediately, and we will take appropriate steps to remove the information
                from our systems.
              </p>

              <h3>8. Changes to the Privacy Policy</h3>
              <p>
                We reserve the right to modify or update this Privacy Policy at any time. Any
                changes will be effective upon posting the revised policy on our website. We
                encourage you to review this policy periodically for any updates.
              </p>

              <h3>9. Contact Us</h3>
              <p>
                If you have any questions, concerns, or requests regarding this Privacy Policy
                or the handling of your personal information, please contact us at {" "}
                <a href="mailto:info@3.141.31.47"> info@3.141.31.47</a>.
              </p>

              <p>
                By using our website or services, you acknowledge that you have read and
                understood this Privacy Policy and agree to the collection, use, and disclosure
                of your information as described herein.
              </p>

            </div>
          </div>
        </div>
      </div>
    </div>

    <Footer />
  </Layout>
)

export const Head = () => <Seo title="Privacy Policy" />

export default PrivacyPolicyPage
