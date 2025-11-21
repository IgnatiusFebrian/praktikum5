"use client"
import { Container, Row, Col, Form, Button, Card } from 'react-bootstrap';

function ContactSection() {
    return (
        <Container className='py-5 position-relative'>
            {/* Background Pattern */}
            <div className="position-absolute top-0 start-0 w-100 h-100 overflow-hidden opacity-5">
                <div className="position-absolute animate-float" style={{top: '10%', left: '10%', fontSize: '120px', color: 'var(--primary-color)'}}>
                    <i className="bi bi-envelope"></i>
                </div>
                <div className="position-absolute animate-float" style={{top: '60%', right: '15%', fontSize: '80px', color: 'var(--secondary-color)', animationDelay: '1s'}}>
                    <i className="bi bi-chat-dots"></i>
                </div>
            </div>

            <Row className='justify-content-center'>
                <Col lg={10} className="mb-3">
                    <div className="text-center mb-5 animate-bounce-in">
                        <h2 className="display-4 fw-bold mb-3">
                            Get In Touch
                        </h2>
                        <p className="lead text mb-4">Ready to start your next project? We&apos;d love to hear from you!</p>
                        <div className="d-flex justify-content-center align-items-center gap-2">
                            <div className="bg-primary rounded-pill" style={{width: '80px', height: '4px'}}></div>
                            <i className="bi bi-heart-fill text-danger fs-4 animate-pulse"></i>
                            <div className="bg-primary rounded-pill" style={{width: '80px', height: '4px'}}></div>
                        </div>
                    </div>

                    <Row>
                        <Col lg={6} className="mb-4">
                            <Card className="glass-effect border-0 shadow-lg animate-fade-in-up h-100">
                                <Card.Body className="p-4">
                                    <div className="text-center mb-4">
                                        <div className="bg-primary bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center" style={{width: '80px', height: '80px'}}>
                                            <i className="bi bi-geo-alt-fill text-primary fs-2"></i>
                                        </div>
                                        <h4 className="mt-3 mb-2">Visit Our Office</h4>
                                        <p className="text-muted">Come say hello at our office</p>
                                    </div>
                                    <div className="text-center">
                                        <p className="mb-2"><i className="bi bi-geo-alt me-2 text-primary"></i>123 Business Street</p>
                                        <p className="mb-2"><i className="bi bi-building me-2 text-primary"></i>Tech City, TC 12345</p>
                                        <p className="mb-0"><i className="bi bi-clock me-2 text-primary"></i>Mon - Fri: 9AM - 6PM</p>
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>

                        <Col lg={6} className="mb-4">
                            <Card className="glass-effect border-0 shadow-lg animate-fade-in-up h-100" style={{animationDelay: '0.2s'}}>
                                <Card.Body className="p-4">
                                    <div className="text-center mb-4">
                                        <div className="bg-primary bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center" style={{width: '80px', height: '80px'}}>
                                            <i className="bi bi-telephone-fill text-primary fs-2"></i>
                                        </div>
                                        <h4 className="mt-3 mb-2">Call Us</h4>
                                        <p className="text-muted">Mon-Fri from 9am to 6pm</p>
                                    </div>
                                    <div className="text-center">
                                        <p className="mb-2"><i className="bi bi-telephone me-2 text-primary"></i>+62 (812) 123-4567</p>
                                        <p className="mb-2"><i className="bi bi-envelope me-2 text-primary"></i>hello@sharenet.com</p>
                                        <p className="mb-0"><i className="bi bi-chat-dots me-2 text-primary"></i>Live chat available</p>
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>

                    <Card className="glass-effect border-0 shadow-lg animate-fade-in-up mt-4" style={{animationDelay: '0.4s'}}>
                        <Card.Body className="p-5">
                            <div className="text-center mb-4">
                                <h3 className="fw-bold mb-2">Send us a Message</h3>
                                <p className="text-muted">Fill out the form below and we&apos;ll get back to you within 24 hours</p>
                            </div>

                            <Form className="text-start">
                                <Row>
                                    <Col md={6} className="mb-3">
                                        <Form.Group controlId="formName">
                                            <Form.Label className="fw-semibold">
                                                <i className="bi bi-person me-2 text-primary"></i>Full Name
                                            </Form.Label>
                                            <Form.Control
                                                type="text"
                                                placeholder="Enter your full name"
                                                className="form-control-lg border-0 bg-white bg-opacity-50"
                                                required
                                            />
                                        </Form.Group>
                                    </Col>
                                    <Col md={6} className="mb-3">
                                        <Form.Group controlId="formEmail">
                                            <Form.Label className="fw-semibold">
                                                <i className="bi bi-envelope me-2 text-primary"></i>Email Address
                                            </Form.Label>
                                            <Form.Control
                                                type="email"
                                                placeholder="Enter your email"
                                                className="form-control-lg border-0 bg-white bg-opacity-50"
                                                required
                                            />
                                        </Form.Group>
                                    </Col>
                                </Row>
                                <Form.Group className="mb-4" controlId="formMessage">
                                    <Form.Label className="fw-semibold">
                                        <i className="bi bi-chat-text me-2 text-primary"></i>Message
                                    </Form.Label>
                                    <Form.Control
                                        as="textarea"
                                        rows={5}
                                        placeholder="Tell us about your project..."
                                        className="border-0 bg-white bg-opacity-50"
                                        required
                                    />
                                </Form.Group>
                                <div className="text-center">
                                    <Button className="btn-custom btn-lg px-5 btn-magnetic" type="submit">
                                        <i className="bi bi-send me-2"></i>
                                        Send Message
                                        <i className="bi bi-arrow-right ms-2"></i>
                                    </Button>
                                </div>
                            </Form>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    )
}

export default ContactSection;
