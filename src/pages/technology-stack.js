import React from "react";
import Layout from "../components/_App/layout";
import Seo from "../components/_App/seo";
import Navbar from "../components/_App/Navbar";
import Footer from "../components/_App/Footer";
import PageBanner from "../components/Common/PageBanner";
import TraceablePointer from "../components/ITStartup/TraceablePointer"
import { Link } from "gatsby";
import {
  Monitor, // For Web Design / UI Design
  Smartphone, // For App Development
  Settings, // For Software / Application Development
  Database, // For Database
  Cloud,
  Server,
  Wrench, // For Cloud Services
} from "lucide-react";

const TechnologyStack = () => (
  <Layout>
    <Navbar />
     
     <TraceablePointer />
     
    <PageBanner pageTitle="Empowering Your Success with Technology" />

    <div className="services-area-two pt-80 pb-50 bg-f9f6f6">
      <div className="container">
        <div className="section-title">
          <h2>Technology Stack</h2>
          <div className="bar"></div>
          <p>
            Our technology stack includes modern frameworks, cloud platforms,
            and enterprise tools that power reliable, future-ready applications.
          </p>
        </div>

        <div className="row justify-content-center">
          <div className="col-lg-4 col-sm-6">
            <div className="single-services-box">
              <div className="icon">
                <Monitor />
              </div>
              <h3>
                <Link to="/service-details">Frontend Technologies</Link>
              </h3>
              <p>
                We use modern frontend tools like{" "}
                <b>
                  JavaScript, HTML, CSS, React, Angular, Vue.js, Flutter, Ionic,
                </b>{" "}
                <b>Bootstrap</b> to build fast, responsive, and engaging user
                experiences.
              </p>
            </div>
          </div>

          <div className="col-lg-4 col-sm-6">
            <div className="single-services-box">
              <div className="icon">
                <Server />
              </div>
              <h3>
                <Link to="/service-details">Backend Technologies</Link>
              </h3>
              <p>
                We develop secure and scalable systems using{" "}
                <b>Java, .NET, PHP, Python, Ruby, Node.js, Scala, Golang,</b>{" "}
                and <b>C/C++</b>, delivering robust server-side performance
                across platforms.
              </p>
            </div>
          </div>

          <div className="col-lg-4 col-sm-6">
            <div className="single-services-box">
              <div className="icon">
                <Smartphone />
              </div>
              <h3>
                <Link to="/service-details">
                  Mobile Application Development
                </Link>
              </h3>
              <p>
                We build powerful mobile apps using{" "}
                <b>Android, iOS, Xamarin, React Native, Ionic,</b> and{" "}
                <b>Flutter</b>, ensuring seamless performance and cross-platform
                compatibility for diverse user needs.
              </p>
            </div>
          </div>

          <div className="col-lg-4 col-sm-6">
            <div className="single-services-box">
              <div className="icon bg-c679e3">
                <Database />
              </div>
              <h3>
                <Link to="/service-details">Databases</Link>
              </h3>
              <p>
                We manage data efficiently with{" "}
                <b>SQL Server, DB2, Oracle, IMS, Cognos,</b> and{" "}
                <b>MS Access</b>, ensuring secure storage, quick access, and
                reliable performance for applications.
              </p>
            </div>
          </div>

          <div className="col-lg-4 col-sm-6">
            <div className="single-services-box">
              <div className="icon bg-c679e3">
                <Cloud />
              </div>
              <h3>
                <Link to="/service-details">Cloud & DevOps</Link>
              </h3>
              <p>
                We leverage <b>AWS, Microsoft Azure, Google Cloud, Docker,</b>{" "}
                and <b>Kubernetes </b>to enable scalable infrastructure, faster
                deployments, and reliable cloud-native solutions for modern
                business needs.
              </p>
            </div>
          </div>

          <div className="col-lg-4 col-sm-6">
            <div className="single-services-box">
              <div className="icon bg-c679e3">
                <Wrench />
              </div>
              <h3>
                <Link to="/service-details">Other Tools</Link>
              </h3>
              <p>
                We use <b>GitHub, Jenkins, Figma, Slack,</b> and <b>Jira </b>to
                improve collaboration, automate workflows, and boost
                productivity, ensuring seamless teamwork and efficient project
                delivery.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <Footer />
  </Layout>
);

export const Head = () => <Seo title="Technology Stack" />;

export default TechnologyStack;
