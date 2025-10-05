import { useState } from "react";
import { Button, Col, Container, Form, Image, Row } from "react-bootstrap";

export const System = () => {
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
    <div className="geokapti-website d-flex flex-column align-items-center w-100">
      <br />
      <br />
      <div className="d-flex flex-column align-items-center">
        <div style={{ width: "150px" }}>
          <Image src="/images/logo.svg" className="w-100" />
        </div>
        <p className="satellites-text" style={{ width: "450px" }}>
          A 3-step process that transforms what the crew no longer uses into raw
          material for new products.
        </p>
      </div>
      {/* Satellites Section */}
      <section className="satellites-section">
        <Container>
          <Row className="align-items-center">
            <Col lg={11} className="d-flex flex-column">
              <div className="section-header text-end">
                {/* <Satellite size={30} className="section-icon" /> */}
                <h2 className="section-title">Module 1: UNIVERSAL SHREDDER</h2>
              </div>
              <div className="d-flex flex-row align-items-center justify-content-center w-100 ml-5 pl-5">
                <div style={{ width: "200px" }}>
                  <Image
                    className="w-100 h-100 rounded-full"
                    src="./images/module-01.svg"
                  />
                </div>
                <p className="satellites-text">
                  What does it do? It breaks everything down into small pieces.
                  <strong>INPUT:</strong> Bags, clothing, foam, plastics,
                  structures.
                  <strong>OUTPUT:</strong> Plastic pellets, textile fibers,
                  metal chips.
                </p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="satellites-section">
        <Container>
          <Row className="align-items-center">
            <Col lg={11} className="d-flex flex-column">
              <div className="section-header text-end">
                {/* <Satellite size={30} className="section-icon" /> */}
                <h2 className="section-title">Module 2: SPACE 3D PRINTER</h2>
              </div>
              <div className="d-flex flex-row align-items-center justify-content-center w-100 ml-5 pl-5">
                <p className="satellites-text">
                  What does it do? It breaks everything down into small pieces.
                  <strong>INPUT:</strong> Bags, clothing, foam, plastics,
                  structures.
                  <strong>OUTPUT:</strong> Plastic pellets, textile fibers,
                  metal chips.
                </p>
                <div style={{ width: "200px" }}>
                  <Image
                    className="w-100 h-100 rounded-full"
                    src="./images/module-01.svg"
                  />
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="satellites-section">
        <Container>
          <Row className="align-items-center">
            <Col lg={11} className="d-flex flex-column">
              <div className="section-header text-end">
                {/* <Satellite size={30} className="section-icon" /> */}
                <h2 className="section-title">Module 3: COMPOSITE MATERIALS PRESS</h2>
              </div>
              <div className="d-flex flex-row align-items-center justify-content-center w-100 ml-5 pl-5">
                <div style={{ width: "200px" }}>
                  <Image
                    className="w-100 h-100 rounded-full"
                    src="./images/module-01.svg"
                  />
                </div>
                <p className="satellites-text">
                  What does it do? Uses heat and pressure to fuse textiles and foams
                  <strong>INPUT:</strong> Textile fibers, shredded foam.
                  <strong>OUTPUT:</strong> Resilient sheets (like Martian particleboard).
                  <strong>CREATES!:</strong> Wall panels, shelving, furniture, boards.
                </p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Footer */}
      <footer className="footer w-100">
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
