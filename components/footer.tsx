"use client"
import { Container, Row, Col, Form, Button, InputGroup } from "react-bootstrap";
import 'bootstrap-icons/font/bootstrap-icons.css';

export default function Footer() {
    return (
        <footer id="footer" className="pt-5 pb-3 position-relative overflow-hidden">
            {/* Background Gradient */}
            <div className="position-absolute top-0 start-0 w-100 h-100" style={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                zIndex: -1
            }}></div>

            {/* Floating Elements */}
            <div className="position-absolute top-0 end-0 opacity-10 animate-float" style={{fontSize: '150px', color: 'white'}}>
                <i className="bi bi-code-slash"></i>
            </div>

            <Container className="position-relative">
                <Row className="mb-5">
                    {/* Brand Section */}
                    <Col lg={4} className="mb-4">
                        <div className="animate-bounce-in">
                            <h3 className="text-white fw-bold mb-3">
                                <span className="text-gradient">ShareNet</span>
                            </h3>
                            <p className="text-white-50 mb-4">
                                Creating innovative web solutions with modern technologies.
                                Building the future of digital experiences, one project at a time.
                            </p>
                            <div className="d-flex gap-3">
                                <div className="bg-white bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center" style={{width: '40px', height: '40px'}}>
                                    <i className="bi bi-check-circle-fill text-success"></i>
                                </div>
                                <div>
                                    <h6 className="text-white mb-1">Trusted by 100+ Clients</h6>
                                    <small className="text-white-50">5+ Years of Excellence</small>
                                </div>
                            </div>
                        </div>
                    </Col>

                    {/* Quick Links */}
                    <Col md={3} lg={2} className="mb-4">
                        <h5 className="text-white fw-bold mb-3">Quick Links</h5>
                        <ul className="list-unstyled">
                            <li className="mb-2">
                                <a href="#home" className="text-white-50 text-decoration-none hover-lift">
                                    <i className="bi bi-chevron-right me-2"></i>Home
                                </a>
                            </li>
                            <li className="mb-2">
                                <a href="#about" className="text-white-50 text-decoration-none hover-lift">
                                    <i className="bi bi-chevron-right me-2"></i>About Us
                                </a>
                            </li>
                            <li className="mb-2">
                                <a href="#services" className="text-white-50 text-decoration-none hover-lift">
                                    <i className="bi bi-chevron-right me-2"></i>Services
                                </a>
                            </li>
                            <li className="mb-2">
                                <a href="#work" className="text-white-50 text-decoration-none hover-lift">
                                    <i className="bi bi-chevron-right me-2"></i>Portfolio
                                </a>
                            </li>
                            <li className="mb-2">
                                <a href="#contact" className="text-white-50 text-decoration-none hover-lift">
                                    <i className="bi bi-chevron-right me-2"></i>Contact
                                </a>
                            </li>
                        </ul>
                    </Col>

                    {/* Services */}
                    <Col md={3} lg={2} className="mb-4">
                        <h5 className="text-white fw-bold mb-3">Services</h5>
                        <ul className="list-unstyled">
                            <li className="mb-2">
                                <a href="#" className="text-white-50 text-decoration-none hover-lift">
                                    <i className="bi bi-dot me-2"></i>Web Development
                                </a>
                            </li>
                            <li className="mb-2">
                                <a href="#" className="text-white-50 text-decoration-none hover-lift">
                                    <i className="bi bi-dot me-2"></i>UI/UX Design
                                </a>
                            </li>
                            <li className="mb-2">
                                <a href="#" className="text-white-50 text-decoration-none hover-lift">
                                    <i className="bi bi-dot me-2"></i>Mobile Apps
                                </a>
                            </li>
                            <li className="mb-2">
                                <a href="#" className="text-white-50 text-decoration-none hover-lift">
                                    <i className="bi bi-dot me-2"></i>SEO Optimization
                                </a>
                            </li>
                            <li className="mb-2">
                                <a href="#" className="text-white-50 text-decoration-none hover-lift">
                                    <i className="bi bi-dot me-2"></i>Consulting
                                </a>
                            </li>
                        </ul>
                    </Col>

                    {/* Contact & Social */}
                    <Col md={6} lg={4} className="mb-4">
                        <h5 className="text-white fw-bold mb-3">Stay Connected</h5>
                        <div className="d-flex gap-3 mb-4">
                            <a href="#" className="social-icon animate-zoom-in">
                                <i className="bi bi-facebook"></i>
                            </a>
                            <a href="#" className="social-icon animate-zoom-in" style={{animationDelay: '0.1s'}}>
                                <i className="bi bi-twitter"></i>
                            </a>
                            <a href="#" className="social-icon animate-zoom-in" style={{animationDelay: '0.2s'}}>
                                <i className="bi bi-instagram"></i>
                            </a>
                            <a href="#" className="social-icon animate-zoom-in" style={{animationDelay: '0.3s'}}>
                                <i className="bi bi-youtube"></i>
                            </a>
                            <a href="#" className="social-icon animate-zoom-in" style={{animationDelay: '0.4s'}}>
                                <i className="bi bi-pinterest"></i>
                            </a>
                        </div>

                        <h6 className="text-white mb-3">Newsletter</h6>
                        <Form className="mb-3">
                            <InputGroup>
                                <Form.Control
                                    type="email"
                                    placeholder="Enter your email"
                                    className="bg-white bg-opacity-10 border-white text-white placeholder-white"
                                />
                                <Button variant="light" className="text-dark fw-semibold btn-magnetic">
                                    <i className="bi bi-envelope me-1"></i>
                                    Subscribe
                                </Button>
                            </InputGroup>
                        </Form>

                        <div className="d-flex align-items-center gap-2">
                            <i className="bi bi-envelope-fill text-primary"></i>
                            <span className="text-white-50">hello@sharenet.com</span>
                        </div>
                    </Col>
                </Row>

                {/* Bottom Section */}
                <Row className="pt-4 border-top border-white border-opacity-10">
                    <Col md={6} className="mb-3">
                        <p className="text-white-50 mb-0">
                            © 2025 <span className="text-gradient fw-semibold">ShareNet</span>.
                            All rights reserved.
                        </p>
                    </Col>
                    <Col md={6} className="text-md-end mb-3">
                        <div className="d-flex justify-content-md-end gap-4">
                            <a href="#" className="text-white-50 text-decoration-none hover-lift small">
                                Privacy Policy
                            </a>
                            <a href="#" className="text-white-50 text-decoration-none hover-lift small">
                                Terms of Service
                            </a>
                            <a href="#" className="text-white-50 text-decoration-none hover-lift small">
                                Cookie Policy
                            </a>
                        </div>
                    </Col>
                </Row>

                {/* Back to Top */}
                <div className="text-center mt-4">
                    <button
                        className="btn btn-link text-white-50 p-0 border-0 bg-transparent"
                        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    >
                        <i className="bi bi-chevron-up fs-4 animate-bounce-in"></i>
                    </button>
                </div>
            </Container>
        </footer>

    )
}
