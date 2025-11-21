'use client'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Container, Row, Col } from 'react-bootstrap';

function WorkSection() {
    return (
        <Container className="py-5 position-relative">
            {/* Background Pattern */}
            <div className="position-absolute top-0 end-0 opacity-10">
                <div className="animate-rotate-in" style={{fontSize: '200px', color: 'white'}}>
                    <i className="bi bi-code-slash"></i>
                </div>
            </div>

            <Row className='mb-5'>
                <Col md={12} className="text-center position-relative">
                    <div className="animate-bounce-in">
                        <h2 className="display-4 fw-bold text-white mb-3 text-gradient">Our Portfolio</h2>
                        <p className="lead text-white-50 mb-4">Explore our latest projects and creative works</p>
                        <div className="d-flex justify-content-center">
                            <Button variant="outline-light" className="btn-outline-custom btn-magnetic">
                                <i className="bi bi-grid me-2"></i>
                                View All Projects
                            </Button>
                        </div>
                    </div>
                </Col>
            </Row>

            <Row>
                <Col md={4} className="mb-4">
                    <div className="portfolio-card position-relative animate-fade-in-up card-3d">
                        <Card.Img variant="top" src="/images/image-44.jpg" className="img-fluid" />
                        <div className="portfolio-overlay d-flex align-items-center justify-content-center">
                            <div className="text-center text-white">
                                <div className="mb-3">
                                    <i className="bi bi-code-slash fs-1 mb-3 animate-pulse"></i>
                                </div>
                                <h4 className="fw-bold mb-2">Web Development</h4>
                                <p className="mb-3">Modern responsive website built with Next.js</p>
                                <div className="d-flex gap-2 justify-content-center">
                                    <Button className="btn-custom btn-magnetic">
                                        <i className="bi bi-eye me-1"></i>
                                        View
                                    </Button>
                                    <Button variant="outline-light" size="sm" className="btn-outline-custom">
                                        <i className="bi bi-link-45deg"></i>
                                    </Button>
                                </div>
                            </div>
                        </div>
                        <div className="position-absolute top-0 start-0 glass-effect text-white p-2 m-3 rounded animate-zoom-in">
                            <small><i className="bi bi-star-fill text-warning me-1"></i>Featured</small>
                        </div>
                    </div>
                </Col>

                <Col md={4} className="mb-4">
                    <div className="portfolio-card position-relative animate-fade-in-up card-3d" style={{animationDelay: '0.2s'}}>
                        <Card.Img variant="top" src="/images/image-45.jpg" className="img-fluid" />
                        <div className="portfolio-overlay d-flex align-items-center justify-content-center">
                            <div className="text-center text-white">
                                <div className="mb-3">
                                    <i className="bi bi-palette fs-1 mb-3 animate-pulse"></i>
                                </div>
                                <h4 className="fw-bold mb-2">UI/UX Design</h4>
                                <p className="mb-3">Creative design solutions with modern aesthetics</p>
                                <div className="d-flex gap-2 justify-content-center">
                                    <Button className="btn-custom btn-magnetic">
                                        <i className="bi bi-eye me-1"></i>
                                        View
                                    </Button>
                                    <Button variant="outline-light" size="sm" className="btn-outline-custom">
                                        <i className="bi bi-link-45deg"></i>
                                    </Button>
                                </div>
                            </div>
                        </div>
                        <div className="position-absolute top-0 start-0 glass-effect text-white p-2 m-3 rounded animate-zoom-in">
                            <small><i className="bi bi-award text-warning me-1"></i>Award</small>
                        </div>
                    </div>
                </Col>

                <Col md={4} className="mb-4">
                    <div className="portfolio-card position-relative animate-fade-in-up card-3d" style={{animationDelay: '0.4s'}}>
                        <Card.Img variant="top" src="/images/image-46.jpg" className="img-fluid" />
                        <div className="portfolio-overlay d-flex align-items-center justify-content-center">
                            <div className="text-center text-white">
                                <div className="mb-3">
                                    <i className="bi bi-phone fs-1 mb-3 animate-pulse"></i>
                                </div>
                                <h4 className="fw-bold mb-2">Mobile Apps</h4>
                                <p className="mb-3">Cross-platform applications for iOS & Android</p>
                                <div className="d-flex gap-2 justify-content-center">
                                    <Button className="btn-custom btn-magnetic">
                                        <i className="bi bi-eye me-1"></i>
                                        View
                                    </Button>
                                    <Button variant="outline-light" size="sm" className="btn-outline-custom">
                                        <i className="bi bi-link-45deg"></i>
                                    </Button>
                                </div>
                            </div>
                        </div>
                        <div className="position-absolute top-0 start-0 glass-effect text-white p-2 m-3 rounded animate-zoom-in">
                            <small><i className="bi bi-lightning text-warning me-1"></i>Trending</small>
                        </div>
                    </div>
                </Col>
            </Row>

            {/* Call to Action */}
            <Row className="mt-5">
                <Col md={12} className="text-center">
                    <div className="animate-slide-in-up">
                        <h3 className="text-white mb-3">Ready to Start Your Project?</h3>
                        <p className="text-white-50 mb-4">Let&apos;s create something amazing together</p>
                        <Button className="btn-custom btn-lg btn-magnetic">
                            <i className="bi bi-envelope me-2"></i>
                            Get In Touch
                        </Button>
                    </div>
                </Col>
            </Row>
        </Container>
    )
}

export default WorkSection;