"use client";
import React from "react";
import Image from "next/image";

// Components
import Navbar from "../components/navbar";
import HeroSection from "../components/herosection";
import WorkSection from "../components/worksection";
import ServiceSection from "../components/servicesection";
import ContactSection from "../components/contactsection";
import Footer from "../components/footer";

// Bootstrap
import { Container } from "react-bootstrap";
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';

 
export default function Home() {
  return (
    <div>
      {/* Scroll Progress Indicator */}
      <div className="scroll-progress" id="scrollProgress"></div>

      {/* Floating Action Button */}
      <button className="fab animate-bounce-in" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
        <i className="bi bi-chevron-up"></i>
      </button>

      {/* Particle Background */}
      <div className="particles-container">
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
      </div>

      <Navbar />
      <main>
        <section id="home">
          <HeroSection />
        </section>

        <section className="section-padding bg-light position-relative about-section-fixed" id="about">
          <Container>
            <Row className="align-items-center">
              <Col md={6} className="animate-slide-in-left">
                <h2 className="display-4 fw-bold mb-4">
                  About <span className="text-gradient">ShareNet</span>
                </h2>
                <h6 className="text-muted mb-4">What We Do?</h6>
                <p className="lead mb-4">
                  We are a creative web development team specializing in modern, responsive websites
                  and web applications. Our expertise spans across Next.js, React, and cutting-edge
                  web technologies to deliver exceptional digital experiences.
                </p>
                <div className="d-flex gap-3 mb-4">
                  <Button className="btn-custom btn-magnetic">Learn More</Button>
                  <Button variant="outline-primary" className="btn-outline-custom btn-magnetic">Our Work</Button>
                </div>

                {/* Stats */}
                <Row className="text-center">
                  <Col xs={4}>
                    <div className="counter text-primary animate-zoom-in">50</div>
                    <small className="text-muted">Projects</small>
                  </Col>
                  <Col xs={4}>
                    <div className="counter text-primary animate-zoom-in">100</div>
                    <small className="text-muted">Clients</small>
                  </Col>
                  <Col xs={4}>
                    <div className="counter text-primary animate-zoom-in">5</div>
                    <small className="text-muted">Years</small>
                  </Col>
                </Row>
              </Col>
              <Col md={6} className="animate-slide-in-right">
                <div className="position-relative card-3d">
                  <Image
                    src="/images/about.jpg"
                    alt="About Us"
                    width={500}
                    height={500}
                    className="img-fluid rounded shadow-lg"
                  />
                  <div className="position-absolute top-0 end-0 glass-effect text-dark p-3 rounded-start animate-bounce-in">
                    <h5 className="mb-0 text-gradient">5+ Years</h5>
                    <small>Experience</small>
                  </div>
                  <div className="position-absolute bottom-0 start-0 glass-effect text-dark p-3 rounded-end animate-slide-in-up">
                    <i className="bi bi-award-fill text-warning me-2"></i>
                    <span>Award Winning</span>
                  </div>
                </div>
              </Col>
            </Row>
          </Container>
        </section>

        <section className="bg-gradient-dark text-white section-padding parallax" id="work">
          <WorkSection />
        </section>

        <section className="section-padding position-relative" id="services">
          <ServiceSection />
        </section>

        <section id="contact" className="parallax">
          <ContactSection />
        </section>

        <Footer />
      </main>

      {/* Scroll Progress Script */}
      <script
        dangerouslySetInnerHTML={{
          __html: `
            window.addEventListener('scroll', function() {
              const scrollTop = window.pageYOffset;
              const docHeight = document.body.offsetHeight - window.innerHeight;
              const scrollPercent = (scrollTop / docHeight) * 100;
              const progressBar = document.getElementById('scrollProgress');
              if (progressBar) {
                progressBar.style.transform = 'scaleX(' + scrollPercent / 100 + ')';
              }
            });
          `,
        }}
      />
    </div>
  );
}
