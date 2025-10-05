import { Image } from "antd";
import { Container, Nav, Navbar, NavDropdown } from "react-bootstrap";
import { Link } from "react-router-dom";

export const MainNavbar = () => {
  return (
    <Navbar expand="lg" className="bg-secondary p-2 navbar" data-bs-theme="light">
      <Container fluid>
        {/* Logo a la izquierda */}
        <Navbar.Brand className="logo">
          <Image src="./images/logo.svg" />
        </Navbar.Brand>
        
        {/* Toggle para mobile */}
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        
        {/* Nav a la derecha */}
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto me-5 gap-5">
            <Nav.Link as={Link} to='/'>Home</Nav.Link>
            <Nav.Link as={Link} to='/system'>The System</Nav.Link>
            <Nav.Link as={Link} to='/gallery'>Gallery</Nav.Link>
            <Nav.Link >Recycle</Nav.Link>
            <Nav.Link as={Link} to='/jezero'>Jezero</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};