import { useState } from "react";
import { Button, Col, Container, Form, Image, Row } from "react-bootstrap";
import { VideoPlayer } from "../components/VideoPlayer";
import frontSvg from "../styles/front.svg";

export const Home = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Message sent successfully!");
  };
  return (
    <div
      className="geokapti-website"
      // style={{ '--bg-image': `url(${frontSvg})` } as React.CSSProperties}
    >
      {/* <VideoPlayer url={"https://www.youtube.com/watch?v=gqxADgZCvIY"}/> */}
      {/* <Image src={frontSvg}/> */}
      <section className="text-center" id="home">
        <Container>
          <Row className="align-items-center">
            <Col
              lg={6}
              className="w-100 align-items-center justify-content-center"
            >
              <h1 className="hero-title">TRANSFORMING TRASH</h1>
              <h2 className="font-bold">IN MARS' FUTURE</h2>
            </Col>
            {/* <Col lg={6}>
              <div className="satellite-visual">
                <Image
                    className="satellite-icon"
                    src="./images/front.svg"
                />
              </div>
            </Col> */}
          </Row>
        </Container>
        <div className="scroll-indicator">↓</div>
      </section>

      {/* About Section */}
      {/* <section className="about-section" id="about">
        <Container>
          <div className="section-header">
            <p className="section-subtitle">WELCOME TO OUR COMPANY</p>
            <h2 className="section-title">ABOUT GEOKAPTI</h2>
          </div>
          <div className="about-content">
            <p className="about-text">
              GeoKapti SAS is a company based in{" "}
              <strong>The Netherlands</strong> that provides{" "}
              <strong>geospatial products</strong>
              for <strong>less capital</strong> allocation.{" "}
              <strong>Earth observation</strong> technology enables us to help
              business.
            </p>
            <p className="about-text">
              GeoKapti provides you with the necessary support through highly
              complex products and applications that are guaranteed by our
              headline and our research product associated with concepts that
              allow us to overcome any kind that can align with your objectives.
              We have a solid base in technical knowledge implemented
              internationally.
            </p>
            <p className="about-text">
              We have developed products for the <strong>academic</strong> and{" "}
              <strong>military</strong> fronts that we sell{" "}
              <strong>
                accessories and consulting in the USA, Panama and Latin America
              </strong>
              . These products allow business to large organizations to build a
              kind of product, company, or achieve your project in compliance
              with technical of regulations, objectives and time frames.
            </p>
            <Button className="btn-custom-secondary">LEARN MORE</Button>
          </div>
        </Container>
      </section> */}

      {/* Capabilities Section */}
      {/* <section className="capabilities-section">
        <Container>
          <div className="section-header">
            <p className="section-subtitle">OUR CAPABILITIES</p>
            <h2 className="section-title">HIGH END SOFTWARE ENGINEERING</h2>
          </div>
          <Row className="capabilities-grid">
            <Col md={3} sm={6} className="capability-item">
              <div className="capability-icon-wrapper">
              </div>
              <h4>Deep Learning & Artificial Intelligence</h4>
            </Col>
            <Col md={3} sm={6} className="capability-item">
              <div className="capability-icon-wrapper">
              </div>
              <h4>Cloud Computing</h4>
            </Col>
            <Col md={3} sm={6} className="capability-item">
              <div className="capability-icon-wrapper">
              </div>
              <h4>Multi-Temporal Infrastructure Modeling</h4>
            </Col>
            <Col md={3} sm={6} className="capability-item">
              <div className="capability-icon-wrapper">
              </div>
              <h4>Embedded Systems Architecture</h4>
            </Col>
          </Row>
        </Container>
      </section> */}

      {/* Satellites Section */}
      <section className="satellites-section">
        <Container>
          <Row className="align-items-center">
            <Col lg={6}>
              <div className="satellite-image me-5">
                {/* <Satellite size={300} className="rotating-satellite" /> */}
                <Image
                  className="w-100 h-100 rounded"
                  src="./images/jezero.jpg"
                />
              </div>
            </Col>
            <Col lg={6}>
              <div className="section-header text-start">
                {/* <Satellite size={30} className="section-icon" /> */}
                <h2 className="section-title">
                  WASTE CONVERSION SYSTEM: JEZERO MISSION
                </h2>
              </div>
              <p className="satellites-text">
                In the Jezero crater, a team of astronauts tests a revolutionary
                system that converts mission waste into vital materials for
                survival. Here, there is no trash, only resources to be
                discovered.
              </p>
            </Col>
          </Row>
        </Container>
      </section>

      {/* High Tech Systems Section */}
      {/* <section className="hightech-section">
        <Container>
          <Row className="align-items-center">
            <Col lg={6}>
              <div className="section-header text-start">
                <p className="section-subtitle">WE WORK WITH SEVERAL</p>
                <h2 className="section-title">HIGH TECH SYSTEMS</h2>
              </div>
              <p className="hightech-text">
                We work with some of the most sophisticated solutions such as
                the world of Artificial Intelligence, various Satellite
                communications, analysis and AI for space. In fact, integration
                management APIS services for large scale data system management
                is something we make simple and greater software indisputably
                practice. Our OS/OD procedure guarantees we find your product
                concept integrated in parallel tools including well maintained
                legacy systems to accelerate building challenging satellites.
              </p>
              <Button className="btn-custom-secondary">LEARN MORE</Button>
            </Col>
            <Col lg={6}>
              <div className="hightech-visual">
                <div className="orbital-ring"></div>
                <div className="play-button-large">▶</div>
              </div>
            </Col>
          </Row>
        </Container>
      </section> */}

      {/* Contact Section */}
      {/* <section className="contact-section" id="contact">
        <Container>
          <div className="section-header">
            <p className="section-subtitle">CONTACT US</p>
            <h2 className="section-title">GET IN TOUCH</h2>
          </div>
          <Form onSubmit={handleSubmit} className="contact-form">
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Control
                    type="text"
                    name="name"
                    placeholder="Name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Control
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />
                </Form.Group>
              </Col>
            </Row>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Control
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={handleInputChange}
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Control
                    type="text"
                    name="subject"
                    placeholder="Subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                  />
                </Form.Group>
              </Col>
            </Row>
            <Form.Group className="mb-3">
              <Form.Control
                as="textarea"
                rows={5}
                name="message"
                placeholder="Message"
                value={formData.message}
                onChange={handleInputChange}
                required
              />
            </Form.Group>
            <div className="text-center">
              <Button type="submit" className="btn-custom-primary">
                SUBMIT
              </Button>
            </div>
          </Form>
        </Container>
      </section> */}

      {/* Footer */}
      <footer className="footer">
        <div className="d-flex justify-content-around align-items-center flex-wrap">
          <div className="footer-logo">
            <div className="logo-text">
              <Image src="/images/logo.svg" className="w-100" />
            </div>
          </div>

          <div className="d-flex flex-column gap-3 align-items-center">
            <div className="social-links">
              <Button href="#" className="social-icon">
                <Image src="/icons/facebook.svg" />
              </Button>
              <Button href="#" className="social-icon">
                <Image src="/icons/instagram.svg" />
              </Button>
              <Button href="#" className="social-icon">
                <Image src="/icons/youtube.svg" />
              </Button>
              <Button href="#" className="social-icon">
                <Image src="/icons/gmail.svg" />
              </Button>
            </div>
            <p className="copyright">
              <strong>Wall-E Space</strong> Development
            </p>
          </div>

          <div className="social-links">
            <Image src="/icons/logo-nasa.svg" style={{ width: "80px" }} />
          </div>
        </div>
      </footer>
    </div>
  );
};
