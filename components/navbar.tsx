'use client'
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';

function navbar() {
    return (
        <Navbar expand="lg" className="navbar-custom fixed-top">
            <Container fluid>
                <Navbar.Brand href="#home" className="fw-bold fs-4">
                    <span className="text-primary">ShareNet</span>
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="navbarScroll" />
                <Navbar.Collapse id="navbarScroll">
                    <Nav className="me-auto my-2 my-lg-0" navbarScroll>
                        <Nav.Link href="#home" className="mx-2 fw-semibold">Home</Nav.Link>
                        <Nav.Link href="#about" className="mx-2 fw-semibold">About</Nav.Link>
                        <Nav.Link href="#work" className="mx-2 fw-semibold">Portfolio</Nav.Link>
                        <Nav.Link href="#services" className="mx-2 fw-semibold">Services</Nav.Link>
                        <Nav.Link href="#contact" className="mx-2 fw-semibold">Contact</Nav.Link>
                    </Nav>
                    <Form className="d-flex">
                        <Form.Control
                            type="search"
                            placeholder="Search..."
                            className="me-2 rounded-pill border-0 shadow-sm"
                            aria-label="Search"
                            style={{ backgroundColor: 'rgba(255,255,255,0.8)' }}
                        />
                        <Button variant="outline-primary" className="rounded-pill px-3">
                            <i className="bi bi-search"></i>
                        </Button>
                    </Form>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    )
}

export default navbar;

