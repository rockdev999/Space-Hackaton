import { useState } from "react";
import { Button, Col, Container, Form, Image, Row } from "react-bootstrap";

export const Recycle = () => {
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
              <h1 className="hero-title">TRANSFORMANDO LA BASURA</h1>
              <h2 className="font-bold">en el futuro de Marte</h2>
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
