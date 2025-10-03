import React from "react";
import Layout from "../components/_App/layout";
import Seo from "../components/_App/seo";
import Navbar from "../components/_App/Navbar";
import Footer from "../components/_App/Footer";
import PageBanner from "../components/Common/PageBanner";
import TraceablePointer from "../components/ITStartup/TraceablePointer";

const CareerPage = () => (
  <Layout>
    <TraceablePointer />
    <Navbar />
    <PageBanner pageTitle="Career Opportunities" />

    <div className="career-area ptb-80">
      <div className="container">
        <div className="section-title">
          <h2>Submit Your Application Using the Form Below</h2>
          <div className="bar"></div>
          <p>Join our team and build your career with us!</p>
        </div>

        <div className="row justify-content-center">
          <div className="col-lg-8 col-md-12">
            <form className="career-form">
              <div className="form-group mb-3">
                <label>Name*</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  className="form-control"
                  required
                />
              </div>

              <div className="form-group mb-3">
                <label>Email*</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email address"
                  className="form-control"
                  required
                />
              </div>

              <div className="form-group mb-3">
                <label>Position Applying*</label>
                <input
                  type="text"
                  name="position"
                  placeholder="e.g. Software Developer"
                  className="form-control"
                  required
                />
              </div>

              <div className="form-group mb-3">
                <label>Attach Your Resume* (PDF only)</label>
                <input type="file" name="resume" accept="application/pdf" className="form-control" required />
              </div>

              <div className="form-group mb-3">
                <label>Cover Letter (PDF only)</label>
                <input type="file" name="coverLetter" accept="application/pdf" className="form-control" />
              </div>

              <div className="form-group mb-3">
                <label>Message</label>
                <textarea
                  name="message"
                  cols="30"
                  rows="5"
                  placeholder="Write a short message..."
                  className="form-control"
                />
              </div>

              <button type="submit" className="btn btn-primary w-100">
                Send Application
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>

    <Footer />
  </Layout>
);

export const Head = () => <Seo title="Career" />;

export default CareerPage;
