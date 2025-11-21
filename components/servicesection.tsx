"use client";
import { Container, Row, Col, Image, Button } from 'react-bootstrap';

function ServiceSection() {
    return (
        <Container className='py-5 position-relative'>
            {/* Floating Elements */}
            <div className="position-absolute top-0 start-0 animate-float" style={{animationDelay: '0s'}}>
                <div className="bg-primary opacity-10 rounded-circle" style={{width: '80px', height: '80px'}}></div>
            </div>
            <div className="position-absolute bottom-0 end-0 animate-float" style={{animationDelay: '2s'}}>
                <div className="bg-secondary opacity-10 rounded-circle" style={{width: '60px', height: '60px'}}></div>
            </div>

            <Row className="mb-5">
                <Col md={12} className="text-center">
                    <div className="animate-bounce-in">
                        <h2 className="display-4 fw-bold mb-3">
                            Our <span className="text-gradient">Services</span>
                        </h2>
                        <p className="lead text-muted mb-4">Professional web development and design solutions</p>
                        <div className="d-flex justify-content-center align-items-center gap-2 mb-4">
                            <div className="bg-primary rounded-pill" style={{width: '60px', height: '4px'}}></div>
                            <i className="bi bi-diamond-fill text-primary fs-4"></i>
                            <div className="bg-primary rounded-pill" style={{width: '60px', height: '4px'}}></div>
                        </div>
                    </div>
                </Col>
            </Row>

            <Row>
                <Col md={4} className="mb-4">
                    <div className="service-card animate-fade-in-up position-relative overflow-hidden">
                        <div className="service-icon neon-glow">
                            <i className="bi bi-code-slash wave"></i>
                        </div>
                        <h3 className="mt-4 mb-3 text-gradient">Web Development</h3>
                        <p className="mb-4">Building modern, responsive websites using Next.js, React, and cutting-edge technologies for exceptional user experiences.</p>
                        <div className="d-flex justify-content-between align-items-center">
                            <Button variant="outline-primary" size="sm" className="btn-outline-custom">
                                Learn More
                            </Button>
                            <div className="d-flex gap-1">
                                <i className="bi bi-star-fill text-warning"></i>
                                <i className="bi bi-star-fill text-warning"></i>
                                <i className="bi bi-star-fill text-warning"></i>
                                <i className="bi bi-star-fill text-warning"></i>
                                <i className="bi bi-star-fill text-warning"></i>
                            </div>
                        </div>
                        <div className="position-absolute top-0 end-0 glass-effect text-primary p-2 rounded-start">
                            <i className="bi bi-check-circle-fill"></i>
                        </div>
                    </div>
                </Col>

                <Col md={4} className="mb-4">
                    <div className="service-card animate-fade-in-up position-relative overflow-hidden" style={{animationDelay: '0.2s'}}>
                        <div className="service-icon neon-glow">
                            <i className="bi bi-palette wave"></i>
                        </div>
                        <h3 className="mt-4 mb-3 text-gradient">UI/UX Design</h3>
                        <p className="mb-4">Creating intuitive and beautiful user interfaces with focus on user experience, modern aesthetics, and accessibility.</p>
                        <div className="d-flex justify-content-between align-items-center">
                            <Button variant="outline-primary" size="sm" className="btn-outline-custom">
                                Learn More
                            </Button>
                            <div className="d-flex gap-1">
                                <i className="bi bi-star-fill text-warning"></i>
                                <i className="bi bi-star-fill text-warning"></i>
                                <i className="bi bi-star-fill text-warning"></i>
                                <i className="bi bi-star-fill text-warning"></i>
                                <i className="bi bi-star-fill text-warning"></i>
                            </div>
                        </div>
                        <div className="position-absolute top-0 end-0 glass-effect text-primary p-2 rounded-start">
                            <i className="bi bi-award-fill"></i>
                        </div>
                    </div>
                </Col>

                <Col md={4} className="mb-4">
                    <div className="service-card animate-fade-in-up position-relative overflow-hidden" style={{animationDelay: '0.4s'}}>
                        <div className="service-icon neon-glow">
                            <i className="bi bi-phone wave"></i>
                        </div>
                        <h3 className="mt-4 mb-3 text-gradient">Mobile Development</h3>
                        <p className="mb-4">Developing cross-platform mobile applications with React Native and modern frameworks for iOS and Android.</p>
                        <div className="d-flex justify-content-between align-items-center">
                            <Button variant="outline-primary" size="sm" className="btn-outline-custom">
                                Learn More
                            </Button>
                            <div className="d-flex gap-1">
                                <i className="bi bi-star-fill text-warning"></i>
                                <i className="bi bi-star-fill text-warning"></i>
                                <i className="bi bi-star-fill text-warning"></i>
                                <i className="bi bi-star-fill text-warning"></i>
                                <i className="bi bi-star-fill text-warning"></i>
                            </div>
                        </div>
                        <div className="position-absolute top-0 end-0 glass-effect text-primary p-2 rounded-start">
                            <i className="bi bi-lightning-fill"></i>
                        </div>
                    </div>
                </Col>
            </Row>

            {/* Additional Services Preview */}
            <Row className="mt-5">
                <Col md={12} className="text-center">
                    <div className="animate-slide-in-up">
                        <h4 className="mb-4">And Much More...</h4>
                        <div className="d-flex justify-content-center gap-4 flex-wrap">
                            <div className="glass-effect p-3 rounded animate-zoom-in">
                                <i className="bi bi-graph-up text-primary fs-4 mb-2"></i>
                                <div className="fw-semibold">SEO Optimization</div>
                            </div>
                            <div className="glass-effect p-3 rounded animate-zoom-in" style={{animationDelay: '0.1s'}}>
                                <i className="bi bi-cloud text-primary fs-4 mb-2"></i>
                                <div className="fw-semibold">Cloud Solutions</div>
                            </div>
                            <div className="glass-effect p-3 rounded animate-zoom-in" style={{animationDelay: '0.2s'}}>
                                <i className="bi bi-shield-check text-primary fs-4 mb-2"></i>
                                <div className="fw-semibold">Security</div>
                            </div>
                            <div className="glass-effect p-3 rounded animate-zoom-in" style={{animationDelay: '0.3s'}}>
                                <i className="bi bi-headset text-primary fs-4 mb-2"></i>
                                <div className="fw-semibold">24/7 Support</div>
                            </div>
                        </div>
                    </div>
                </Col>
            </Row>
        </Container>
    )
}

export default ServiceSection;
