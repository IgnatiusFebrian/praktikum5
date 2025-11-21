"use client"
import Carousel from 'react-bootstrap/Carousel';
import { Container, Row, Col, Button } from 'react-bootstrap';

interface Slide {
    title: string;
    subtitle: string;
    imageUrl: string;
}

const HeroSection = () => {
    const slides: Slide[] = [
        {
            title: "Welcome to ShareNet",
            subtitle: "Discover amazing web development projects and modern design solutions",
            imageUrl: "/images/banner_01.JPG",
        },
        {
            title: "Innovative Solutions",
            subtitle: "Building responsive and interactive websites with Next.js and React",
            imageUrl: "/images/banner_02.JPG",
        },
        {
            title: "Professional Development",
            subtitle: "Creating high-quality web applications with modern technologies",
            imageUrl: "/images/banner_03.jpg",
        },
    ]

    return (
        <div className="hero-carousel position-relative">
            <Carousel fade interval={6000} data-bs-theme="dark" controls={false} indicators={false}>
                {slides.map((slide, index) => (
                    <Carousel.Item key={index}>
                        <div
                            className="position-relative d-flex align-items-center parallax"
                            style={{
                                backgroundImage:`url(${slide.imageUrl})`,
                                backgroundSize: "cover",
                                backgroundPosition: "center",
                                height: "100vh",
                                minHeight: "700px",
                            }}>
                            <div className="hero-overlay"></div>

                            {/* Animated Shapes */}
                            <div className="position-absolute top-0 end-0 w-100 h-100 overflow-hidden">
                                <div className="position-absolute animate-bounce-in" style={{top: '10%', right: '10%', width: '100px', height: '100px', background: 'rgba(102, 126, 234, 0.1)', borderRadius: '50%', animationDelay: '0.5s'}}></div>
                                <div className="position-absolute animate-rotate-in" style={{top: '20%', right: '20%', width: '60px', height: '60px', background: 'rgba(118, 75, 162, 0.1)', borderRadius: '50%', animationDelay: '1s'}}></div>
                                <div className="position-absolute animate-zoom-in" style={{top: '30%', right: '5%', width: '80px', height: '80px', background: 'rgba(240, 147, 251, 0.1)', borderRadius: '50%', animationDelay: '1.5s'}}></div>
                            </div>

                            <Container className="position-relative z-index-1">
                                <Row className="justify-content-center">
                                    <Col lg={10} className="text-center">
                                        <div className="animate-fade-in-up">
                                            <h1 className="display-1 fw-bold text-white mb-4 text-shadow">
                                                {slide.title.split(' ').map((word, i) =>
                                                    word === 'Praktikum' ? (
                                                        <span key={i} className="text-gradient">{word} </span>
                                                    ) : (
                                                        <span key={i}>{word} </span>
                                                    )
                                                )}
                                            </h1>
                                            <p className="lead fs-4 text-white-50 mb-5 animate-slide-in-up" style={{animationDelay: '0.3s'}}>
                                                {slide.subtitle}
                                            </p>
                                            <div className="d-flex justify-content-center gap-3 mb-5 animate-bounce-in" style={{animationDelay: '0.6s'}}>
                                                <Button className="btn-custom btn-lg btn-magnetic px-4 py-3">
                                                    <i className="bi bi-rocket-takeoff me-2"></i>
                                                    Get Started
                                                </Button>
                                                <Button variant="outline-light" size="lg" className="btn-outline-custom btn-magnetic px-4 py-3">
                                                    <i className="bi bi-play-circle me-2"></i>
                                                    Watch Demo
                                                </Button>
                                            </div>
                                        </div>

                                        {/* Scroll Indicator */}
                                        <div className="position-absolute bottom-0 start-50 translate-middle-x mb-5 animate-bounce-in" style={{animationDelay: '1s'}}>
                                            <div className="d-flex flex-column align-items-center text-white-50">
                                                <small className="mb-2">Scroll Down</small>
                                                <div className="scroll-mouse">
                                                    <div className="scroll-mouse-wheel"></div>
                                                </div>
                                            </div>
                                        </div>
                                    </Col>
                                </Row>
                            </Container>
                        </div>
                    </Carousel.Item>
                ))}
            </Carousel>
        </div>
    )
}

export default HeroSection;