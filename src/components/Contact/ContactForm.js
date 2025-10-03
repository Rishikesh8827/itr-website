import React from "react";
import { ChevronDown } from "lucide-react";

import ContactImg from "../../images/contact-img.png";

const ContactForm = () => {
  return (
    <>
      <div className="contact-area ptb-80">
        <div className="container">
          <div className="section-title">
            <h2>Get In Touch With Us</h2>
            <div className="bar"></div>
            <p>Anything On your Mind. We’ll Be Glad To Assist You!</p>
          </div>

          <div className="row align-items-center">
            <div className="col-lg-6 col-md-12">
              <img src={ContactImg} alt="Contact" />
            </div>

            <div className="col-lg-6 col-md-12">
              <form id="contactForm">
                <div className="row">
                  <div className="col-lg-12 col-md-12">
                    <div className="form-group">
                      <input
                        type="text"
                        name="name"
                        placeholder="Your Name"
                        className="form-control"
                      />
                    </div>
                  </div>

                  <div className="col-lg-12 col-md-12">
                    <div className="form-group">
                      <input
                        type="text"
                        name="email"
                        placeholder="Your email address"
                        className="form-control"
                      />
                    </div>
                  </div>

                  <div className="col-lg-6 col-md-6">
                    <div className="form-group">
                      <input
                        type="text"
                        name="number"
                        placeholder="Your phone number"
                        className="form-control"
                      />
                    </div>
                  </div>

                  <div className="col-lg-6 col-md-6">
                    <div
                      className="form-group"
                      style={{ position: "relative" }}
                    >
                      <select
                        name="service"
                        className="form-control"
                        defaultValue=""
                        style={{
                          appearance: "none",
                          WebkitAppearance: "none",
                          MozAppearance: "none",
                          paddingRight: "40px", // space for arrow
                        }}
                      >
                        <option value="" disabled>
                          Select a Service
                        </option>
                        <option value="web-development">
                          Custom Application Development
                        </option>
                        <option value="mobile-app">
                          Mobile Application Development
                        </option>
                        <option value="ui-ux">
                          Web Application Development{" "}
                        </option>
                        <option value="it-consulting">
                          Managed It Services
                        </option>
                        <option value="support">AWS Migration Services</option>
                        <option value="support">Mainframe Modernization</option>
                        <option value="support">Accounting Services</option>
                        <option value="support">Other</option>
                      </select>

                      {/* Custom Down Arrow */}
                      <span
                        style={{
                          position: "absolute",
                          right: "15px",
                          top: "50%",
                          transform: "translateY(-50%)",
                          pointerEvents: "none",
                          fontSize: "14px",
                          color: "#666",
                        }}
                      >
                        <ChevronDown size={18} color="#44ce6f" />
                      </span>
                    </div>
                  </div>

                  <div className="col-lg-12 col-md-12">
                    <div className="form-group">
                      <textarea
                        name="text"
                        cols="30"
                        rows="5"
                        placeholder="Tell us more about your requirements…"
                        className="form-control"
                      />
                    </div>
                  </div>

                  <div className="col-lg-12 col-sm-12">
                    <button type="submit" className="btn btn-primary">
                      Send Message
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ContactForm;
