import React from "react";
import Layout from "../components/_App/layout";
import Seo from "../components/_App/seo";
import Navbar from "../components/_App/Navbar";
import Footer from "../components/_App/Footer";
import PageBanner from "../components/Common/PageBanner";
import TraceablePointer from "../components/ITStartup/TraceablePointer";
import manufacturingImg from "../images/manufacturing.gif"

import ServicesDetails1 from "../images/services-details-image/services-details1.png";

const Manufacturing = () => (
  <Layout>
    <Navbar />
    <TraceablePointer />
    <PageBanner pageTitle="Manufacturing" />

    <div className="services-details-area ptb-40">
      <div className="container">
        {/* Intro Section */}
        <div className="row align-items-center">
          <div className="col-lg-6 services-details">
            <div className="services-details-desc">
              <h3>IT Services for Manufacturing in Arlington Heights</h3>
              <p>
                ITR Consulting provides manufacturing companies in Arlington
                Heights with modern IT services designed to meet the fast-paced
                demands of today’s production environments. We help factories,
                plants, and supply-chain operators improve efficiency, security,
                and productivity through technology that is built for long-term
                reliability. From process automation that reduces downtime and
                human error, to custom software development that optimizes
                equipment monitoring and order tracking, and cloud migration
                services that enable scalability and real-time data access, we
                deliver solutions that align with your production goals. Our
                mission is to help manufacturers cut costs, streamline
                operations, maintain quality control, and achieve continuous
                improvement while building a strong, future-ready foundation for
                growth.
              </p>
            </div>
          </div>
          <div className="col-lg-6 services-details-image">
            <img
              src={manufacturingImg}
              className="animate__animated animate__fadeInUp"
              alt="Manufacturing IT Services"
            />
          </div>
        </div>

        <div className="separate"></div>

        {/* Tailored IT Services */}
        <div className="row mb-5">
          <div className="col-lg-12">
            <h3>Tailored IT Services for Manufacturing Businesses</h3>
            <p>
              Manufacturers face unique demands: tight production schedules,
              supply-chain complexity, and strict quality standards. Our experts
              assess your workflows and implement IT services that address data
              integration, real-time monitoring, and compliance tracking. We
              create a unified technology stack—linking ERP, MES, and SCADA
              systems— to give you accurate insights and support continuous
              improvement.
            </p>
          </div>
        </div>

        {/* Custom Software */}
        <div className="row mb-5">
          <div className="col-lg-12">
            <h3>Custom Software Built for Production Workflows</h3>
            <p>
              Off-the-shelf software often overlooks the nuances of process
              manufacturing. Our developers build applications tailored to your
              equipment, materials handling, and reporting requirements. Whether
              you need a dashboard for machine performance, a custom
              order-tracking tool, or batch-processing automation, we deliver
              secure, scalable software that integrates smoothly with your
              existing controls and databases.
            </p>
          </div>
        </div>

        {/* Process Automation */}
        <div className="row mb-5">
          <div className="col-lg-12">
            <h3>Process Automation Solutions</h3>
            <p>
              Manual tasks and fragmented systems can cause bottlenecks and
              quality issues. We implement process automation for manufacturers
              in Arlington Heights to replace repetitive steps with reliable,
              code-driven workflows. From automated material handling to robotic
              process orchestration, our services boost throughput and minimize
              human error—resulting in faster cycle times, consistent outputs,
              and better resource utilization across your plant.
            </p>
          </div>
        </div>

        {/* Cloud Computing */}
        <div className="row mb-5">
          <div className="col-lg-12">
            <h3>Cloud Computing Services</h3>
            <p>
              Migrating to cloud-based platforms gives manufacturers the agility
              to adjust capacity, analyze large datasets, and support IoT
              deployments. Our cloud computing services guide you through
              planning, migration, and ongoing management on AWS, Azure, or
              Google Cloud. We secure your data, configure backups, and optimize
              performance so you gain cost-effective scalability without added
              internal overhead.
            </p>
          </div>
        </div>

        {/* Managed IT Services */}
        <div className="row mb-5">
          <div className="col-lg-12">
            <h3>Managed IT Services</h3>
            <p>
              Continuous uptime and rapid response matter on the factory floor.
              Our managed IT services for manufacturing companies in Arlington
              Heights cover network monitoring, patch management, and
              cybersecurity tailored to industrial environments. We monitor
              systems 24/7, resolve issues before they escalate, and keep your
              infrastructure compliant with industry standards. With proactive
              maintenance and support, your systems stay secure and reliable.
            </p>
          </div>
        </div>

        {/* Mainframe Modernization */}
        <div className="row mb-5">
          <div className="col-lg-12">
            <h3>Mainframe Modernization</h3>
            <p>
              Many manufacturers still rely on outdated mainframe systems for
              scheduling, billing, or inventory control. We migrate those legacy
              platforms into modern, cloud-based architectures. Our process
              preserves critical data and custom logic while introducing faster
              processing, enhanced security, and seamless integration with new
              automation tools—helping you modernize without losing what matters
              most.
            </p>
          </div>
        </div>

        {/* Closing Section */}
        <div className="row mb-5">
          <div className="col-lg-12 services-details">
            <div className="services-details-desc">
              <h3>Partner With ITR Consulting</h3>
              <h6>
                Serving Arlington Heights Manufacturers With Precision IT
                Services
              </h6>
              <p>
                Serving Arlington Heights manufacturers with precision IT
                services, we help streamline production, boost efficiency, and
                strengthen security. Whether you need process automation, custom
                software, or cloud migration, ITR Consulting provides solutions
                that align with your production goals. Contact our team today
                for a free consultation and discover how we can help your
                manufacturing business cut costs, increase throughput, and
                achieve sustainable growth.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <Footer />
  </Layout>
);

export const Head = () => <Seo title="Manufacturing" />;

export default Manufacturing;
